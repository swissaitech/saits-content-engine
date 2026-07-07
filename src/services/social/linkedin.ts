const LINKEDIN_API_BASE = "https://api.linkedin.com/v2";
const LINKEDIN_OAUTH_BASE = "https://www.linkedin.com/oauth/v2";

export interface LinkedInPostParams {
  accessToken: string;
  authorUrn: string;
  text: string;
  visibility?: "PUBLIC" | "CONNECTIONS";
  mediaUrls?: string[];
  mediaType?: "IMAGE" | "VIDEO" | "ARTICLE";
  title?: string;
  description?: string;
}

export interface LinkedInImageUploadParams {
  accessToken: string;
  authorUrn: string;
  imageUrl: string;
}

export interface LinkedInVideoUploadParams {
  accessToken: string;
  authorUrn: string;
  videoUrl: string;
}

export interface LinkedInPostResult {
  postUrn: string;
  postId: string;
}

export interface LinkedInProfile {
  id: string;
  firstName: Record<string, string>;
  lastName: Record<string, string>;
  profilePicture?: string;
}

export interface LinkedInTokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  scope: string;
}

interface LinkedInErrorResponse {
  message: string;
  status: number;
  code?: string;
}

class LinkedInApiError extends Error {
  status: number;
  code?: string;

  constructor(response: LinkedInErrorResponse) {
    super(response.message);
    this.name = "LinkedInApiError";
    this.status = response.status;
    this.code = response.code;
  }
}

async function linkedinRequest<T>(
  url: string,
  accessToken: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "LinkedIn-Version": "202401",
      "X-Restli-Protocol-Version": "2.0.0",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorBody = await response.text();
    let parsed: LinkedInErrorResponse;
    try {
      parsed = JSON.parse(errorBody);
    } catch {
      parsed = { message: errorBody, status: response.status };
    }
    throw new LinkedInApiError({
      message: parsed.message || `LinkedIn API error: ${response.status}`,
      status: response.status,
      code: parsed.code,
    });
  }

  const text = await response.text();
  if (!text) return {} as T;
  return JSON.parse(text) as T;
}

export async function uploadImage(
  params: LinkedInImageUploadParams
): Promise<string> {
  const { accessToken, authorUrn, imageUrl } = params;

  const imageResponse = await fetch(imageUrl);
  if (!imageResponse.ok) {
    throw new Error(`Failed to fetch image from ${imageUrl}: ${imageResponse.status}`);
  }
  const imageBuffer = await imageResponse.arrayBuffer();
  const contentType = imageResponse.headers.get("content-type") || "image/png";

  const initResponse = await linkedinRequest<{
    value: {
      uploadUrl: string;
      image: string;
    };
  }>(
    `${LINKEDIN_API_BASE}/images?action=initializeUpload`,
    accessToken,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        initializeUploadRequest: {
          owner: authorUrn,
        },
      }),
    }
  );

  const { uploadUrl, image: imageUrn } = initResponse.value;

  const uploadResponse = await fetch(uploadUrl, {
    method: "PUT",
    headers: {
      "Content-Type": contentType,
    },
    body: imageBuffer,
  });

  if (!uploadResponse.ok) {
    throw new Error(`Image upload failed: ${uploadResponse.status}`);
  }

  return imageUrn;
}

export async function uploadVideo(
  params: LinkedInVideoUploadParams
): Promise<string> {
  const { accessToken, authorUrn, videoUrl } = params;

  const videoResponse = await fetch(videoUrl);
  if (!videoResponse.ok) {
    throw new Error(`Failed to fetch video from ${videoUrl}: ${videoResponse.status}`);
  }
  const videoBuffer = await videoResponse.arrayBuffer();
  const videoSize = videoBuffer.byteLength;

  const initResponse = await linkedinRequest<{
    value: {
      uploadUrl: string;
      video: string;
      uploadInstructions: Array<{
        uploadUrl: string;
        firstByte: number;
        lastByte: number;
      }>;
    };
  }>(
    `${LINKEDIN_API_BASE}/videos?action=initializeUpload`,
    accessToken,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        initializeUploadRequest: {
          owner: authorUrn,
          fileSizeBytes: videoSize,
        },
      }),
    }
  );

  const { video: videoUrn, uploadInstructions } = initResponse.value;

  for (const instruction of uploadInstructions) {
    const start = instruction.firstByte;
    const end = instruction.lastByte + 1;
    const chunk = videoBuffer.slice(start, end);

    const chunkResponse = await fetch(instruction.uploadUrl, {
      method: "PUT",
      headers: {
        "Content-Type": "application/octet-stream",
      },
      body: chunk,
    });

    if (!chunkResponse.ok) {
      throw new Error(`Video chunk upload failed: ${chunkResponse.status}`);
    }
  }

  let processing = true;
  let attempts = 0;
  const maxAttempts = 60;

  while (processing && attempts < maxAttempts) {
    await new Promise((resolve) => setTimeout(resolve, 5000));

    const statusResponse = await linkedinRequest<{
      status: string;
    }>(
      `${LINKEDIN_API_BASE}/videos/${encodeURIComponent(videoUrn)}`,
      accessToken
    );

    if (statusResponse.status === "AVAILABLE") {
      processing = false;
    } else if (statusResponse.status === "PROCESSING_FAILED") {
      throw new Error("Video processing failed on LinkedIn");
    }

    attempts++;
  }

  if (processing) {
    throw new Error("Video processing timed out");
  }

  return videoUrn;
}

export async function createPost(
  params: LinkedInPostParams
): Promise<LinkedInPostResult> {
  const {
    accessToken,
    authorUrn,
    text,
    visibility = "PUBLIC",
    mediaUrls,
    mediaType,
    title,
    description,
  } = params;

  const mediaUrns: string[] = [];

  if (mediaUrls && mediaUrls.length > 0) {
    if (mediaType === "VIDEO") {
      const videoUrn = await uploadVideo({
        accessToken,
        authorUrn,
        videoUrl: mediaUrls[0],
      });
      mediaUrns.push(videoUrn);
    } else {
      for (const url of mediaUrls) {
        const imageUrn = await uploadImage({
          accessToken,
          authorUrn,
          imageUrl: url,
        });
        mediaUrns.push(imageUrn);
      }
    }
  }

  const ugcPostBody: Record<string, unknown> = {
    author: authorUrn,
    lifecycleState: "PUBLISHED",
    visibility: {
      "com.linkedin.ugc.MemberNetworkVisibility": visibility,
    },
    specificContent: {
      "com.linkedin.ugc.ShareContent": buildShareContent(
        text,
        mediaUrns,
        mediaType,
        title,
        description
      ),
    },
  };

  const response = await linkedinRequest<{ id: string }>(
    `${LINKEDIN_API_BASE}/ugcPosts`,
    accessToken,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ugcPostBody),
    }
  );

  return {
    postUrn: response.id,
    postId: response.id.split(":").pop() || response.id,
  };
}

function buildShareContent(
  text: string,
  mediaUrns: string[],
  mediaType?: "IMAGE" | "VIDEO" | "ARTICLE",
  title?: string,
  description?: string
): Record<string, unknown> {
  if (mediaUrns.length === 0) {
    return {
      shareCommentary: { text },
      shareMediaCategory: "NONE",
    };
  }

  if (mediaType === "VIDEO") {
    return {
      shareCommentary: { text },
      shareMediaCategory: "VIDEO",
      media: mediaUrns.map((urn) => ({
        status: "READY",
        description: description ? { text: description } : undefined,
        media: urn,
        title: title ? { text: title } : undefined,
      })),
    };
  }

  if (mediaUrns.length === 1) {
    return {
      shareCommentary: { text },
      shareMediaCategory: "IMAGE",
      media: [
        {
          status: "READY",
          description: description ? { text: description } : undefined,
          media: mediaUrns[0],
          title: title ? { text: title } : undefined,
        },
      ],
    };
  }

  return {
    shareCommentary: { text },
    shareMediaCategory: "CAROUSEL",
    media: mediaUrns.map((urn) => ({
      status: "READY",
      media: urn,
    })),
  };
}

export async function getPost(
  postUrn: string,
  accessToken: string
): Promise<Record<string, unknown>> {
  return linkedinRequest<Record<string, unknown>>(
    `${LINKEDIN_API_BASE}/ugcPosts/${encodeURIComponent(postUrn)}`,
    accessToken
  );
}

export async function deletePost(
  postUrn: string,
  accessToken: string
): Promise<void> {
  const response = await fetch(
    `${LINKEDIN_API_BASE}/ugcPosts/${encodeURIComponent(postUrn)}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "LinkedIn-Version": "202401",
        "X-Restli-Protocol-Version": "2.0.0",
      },
    }
  );

  if (!response.ok) {
    const errorBody = await response.text();
    throw new LinkedInApiError({
      message: errorBody || `Failed to delete post: ${response.status}`,
      status: response.status,
    });
  }
}

export async function getProfile(
  accessToken: string
): Promise<LinkedInProfile> {
  return linkedinRequest<LinkedInProfile>(
    `${LINKEDIN_API_BASE}/me`,
    accessToken
  );
}

export async function refreshToken(
  currentRefreshToken: string
): Promise<LinkedInTokenResponse> {
  const clientId = process.env.LINKEDIN_CLIENT_ID;
  const clientSecret = process.env.LINKEDIN_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("LinkedIn OAuth credentials not configured");
  }

  const params = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: currentRefreshToken,
    client_id: clientId,
    client_secret: clientSecret,
  });

  const response = await fetch(`${LINKEDIN_OAUTH_BASE}/accessToken`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params.toString(),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new LinkedInApiError({
      message: errorBody || `Token refresh failed: ${response.status}`,
      status: response.status,
    });
  }

  return response.json() as Promise<LinkedInTokenResponse>;
}

export function getOAuthUrl(scopes: string[] = ["openid", "profile", "email", "w_member_social", "r_liteprofile"]): string {
  const clientId = process.env.LINKEDIN_CLIENT_ID;
  const redirectUri = process.env.LINKEDIN_REDIRECT_URI || `${process.env.NEXT_PUBLIC_APP_URL}/api/social/linkedin/auth`;

  if (!clientId) {
    throw new Error("LinkedIn OAuth credentials not configured");
  }

  const params = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: scopes.join(" "),
    state: crypto.randomUUID(),
  });

  return `https://www.linkedin.com/oauth/v2/authorization?${params.toString()}`;
}

export async function exchangeCodeForTokens(
  code: string
): Promise<LinkedInTokenResponse> {
  const clientId = process.env.LINKEDIN_CLIENT_ID;
  const clientSecret = process.env.LINKEDIN_CLIENT_SECRET;
  const redirectUri = process.env.LINKEDIN_REDIRECT_URI || `${process.env.NEXT_PUBLIC_APP_URL}/api/social/linkedin/auth`;

  if (!clientId || !clientSecret) {
    throw new Error("LinkedIn OAuth credentials not configured");
  }

  const params = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
    client_id: clientId,
    client_secret: clientSecret,
  });

  const response = await fetch(`${LINKEDIN_OAUTH_BASE}/accessToken`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params.toString(),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new LinkedInApiError({
      message: errorBody || `Token exchange failed: ${response.status}`,
      status: response.status,
    });
  }

  return response.json() as Promise<LinkedInTokenResponse>;
}
