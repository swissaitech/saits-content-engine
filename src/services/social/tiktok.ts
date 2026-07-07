const TIKTOK_API_BASE = "https://open.tiktokapis.com/v2";

export interface TikTokUploadParams {
  accessToken: string;
  videoUrl: string;
  title: string;
  privacyLevel?: "SELF_ONLY" | "MUTUAL_FOLLOW_FRIENDS" | "FOLLOWER_OF_CREATOR" | "PUBLIC_TO_EVERYONE";
  disableComment?: boolean;
  disableDuet?: boolean;
  disableStitch?: boolean;
}

export interface TikTokPublishResponse {
  data: {
    publish_id: string;
  };
  error: {
    code: string;
    message: string;
    log_id: string;
  };
}

export interface TikTokPublishStatus {
  data: {
    status: "PUBLISH_COMPLETE" | "FAILED" | "PROCESSING_UPLOAD" | "PROCESSING_DOWNLOAD" | "SENDING_TO_USER_INBOX" | "UPLOADING_VIDEO" | "DOWNLOADING_VIDEO" | "INITIALIZING";
    publicaly_available_post_id: number[] | null;
    fail_reason: string | null;
  };
  error: {
    code: string;
    message: string;
    log_id: string;
  };
}

export interface TikTokCreatorInfo {
  data: {
    user: {
      display_name: string;
      username: string;
      avatar_url: string;
      avatar_url_100: string;
      avatar_large_url: string;
      is_verified: boolean;
    };
    creator_info: {
      creator_avatar_url: string;
      creator_avatar_url_100: string;
      creator_nickname: string;
      privacy_level_options: string[];
      comment_disabled: boolean;
      duet_disabled: boolean;
      stitch_disabled: boolean;
      max_video_post_duration_sec: number;
    };
    post_limit: {
      daily_video_post_limit: number;
      remaining_daily_video_post_limit: number;
    };
  };
  error: {
    code: string;
    message: string;
    log_id: string;
  };
}

export interface TikTokTokenResponse {
  access_token: string;
  expires_in: number;
  open_id: string;
  refresh_token: string;
  refresh_expires_in: number;
  scope: string;
  token_type: string;
}

export class TikTokApiError extends Error {
  constructor(
    message: string,
    public code: string,
    public logId: string,
    public statusCode?: number
  ) {
    super(message);
    this.name = "TikTokApiError";
  }
}

async function tiktokRequest<T>(
  url: string,
  options: RequestInit,
  accessToken?: string
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json; charset=UTF-8",
    ...(options.headers as Record<string, string>),
  };

  if (accessToken) {
    headers["Authorization"] = `Bearer ${accessToken}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 429) {
    throw new TikTokApiError(
      "TikTok rate limit exceeded",
      "RATE_LIMIT_EXCEEDED",
      "",
      429
    );
  }

  const body = await response.json() as T & { error?: { code: string; message: string; log_id: string } };

  if (body.error && body.error.code !== "ok") {
    throw new TikTokApiError(
      body.error.message,
      body.error.code,
      body.error.log_id,
      response.status
    );
  }

  return body;
}

export async function uploadVideo(params: TikTokUploadParams): Promise<string> {
  const result = await tiktokRequest<TikTokPublishResponse>(
    `${TIKTOK_API_BASE}/post/publish/video/init/`,
    {
      method: "POST",
      body: JSON.stringify({
        post_info: {
          title: params.title,
          privacy_level: params.privacyLevel ?? "SELF_ONLY",
          disable_comment: params.disableComment ?? false,
          disable_duet: params.disableDuet ?? false,
          disable_stitch: params.disableStitch ?? false,
        },
        source_info: {
          source: "FILE_UPLOAD",
          video_size: 0,
          chunk_size: 0,
          total_chunk_count: 0,
        },
      }),
    },
    params.accessToken
  );

  const publishId = result.data?.publish_id;
  if (!publishId) {
    throw new TikTokApiError(
      "No publish_id returned",
      "MISSING_PUBLISH_ID",
      ""
    );
  }

  const uploadUrl = (result as unknown as { data: { upload_url?: string } }).data?.upload_url;

  if (uploadUrl) {
    const videoResponse = await fetch(params.videoUrl);
    if (!videoResponse.ok) {
      throw new Error(`Failed to fetch video from ${params.videoUrl}`);
    }
    const videoBlob = await videoResponse.blob();

    const uploadResponse = await fetch(uploadUrl, {
      method: "PUT",
      headers: {
        "Content-Range": `bytes 0-${videoBlob.size - 1}/${videoBlob.size}`,
        "Content-Type": "video/mp4",
        "Content-Length": String(videoBlob.size),
      },
      body: videoBlob,
    });

    if (!uploadResponse.ok) {
      throw new TikTokApiError(
        `Video upload failed: ${uploadResponse.statusText}`,
        "UPLOAD_FAILED",
        "",
        uploadResponse.status
      );
    }
  }

  return publishId;
}

export async function checkPublishStatus(
  accessToken: string,
  publishId: string
): Promise<TikTokPublishStatus["data"]> {
  const result = await tiktokRequest<TikTokPublishStatus>(
    `${TIKTOK_API_BASE}/post/publish/status/get/`,
    {
      method: "POST",
      body: JSON.stringify({ publish_id: publishId }),
    },
    accessToken
  );

  return result.data;
}

export async function getCreatorInfo(
  accessToken: string
): Promise<TikTokCreatorInfo["data"]> {
  const result = await tiktokRequest<TikTokCreatorInfo>(
    `${TIKTOK_API_BASE}/user/info/?fields=username,display_name,avatar_url,avatar_url_100,avatar_large_url,is_verified`,
    { method: "GET" },
    accessToken
  );

  return result.data;
}

export async function refreshToken(
  refreshTokenValue: string
): Promise<TikTokTokenResponse> {
  const clientKey = process.env.TIKTOK_CLIENT_KEY;
  const clientSecret = process.env.TIKTOK_CLIENT_SECRET;

  if (!clientKey || !clientSecret) {
    throw new Error("TIKTOK_CLIENT_KEY or TIKTOK_CLIENT_SECRET not configured");
  }

  const response = await fetch(`${TIKTOK_API_BASE}/oauth/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_key: clientKey,
      client_secret: clientSecret,
      grant_type: "refresh_token",
      refresh_token: refreshTokenValue,
    }),
  });

  if (!response.ok) {
    throw new TikTokApiError(
      `Token refresh failed: ${response.statusText}`,
      "TOKEN_REFRESH_FAILED",
      "",
      response.status
    );
  }

  return response.json() as Promise<TikTokTokenResponse>;
}

export function getOAuthUrl(): string {
  const clientKey = process.env.TIKTOK_CLIENT_KEY;
  const redirectUri = process.env.TIKTOK_REDIRECT_URI;

  if (!clientKey || !redirectUri) {
    throw new Error("TIKTOK_CLIENT_KEY or TIKTOK_REDIRECT_URI not configured");
  }

  const params = new URLSearchParams({
    client_key: clientKey,
    redirect_uri: redirectUri,
    scope: "user.info.basic,video.publish,video.upload",
    response_type: "code",
    state: crypto.randomUUID(),
  });

  return `https://www.tiktok.com/v2/auth/authorize/?${params.toString()}`;
}

export async function exchangeCodeForToken(
  code: string
): Promise<TikTokTokenResponse> {
  const clientKey = process.env.TIKTOK_CLIENT_KEY;
  const clientSecret = process.env.TIKTOK_CLIENT_SECRET;
  const redirectUri = process.env.TIKTOK_REDIRECT_URI;

  if (!clientKey || !clientSecret || !redirectUri) {
    throw new Error("TikTok OAuth environment variables not configured");
  }

  const response = await fetch(`${TIKTOK_API_BASE}/oauth/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_key: clientKey,
      client_secret: clientSecret,
      code,
      grant_type: "authorization_code",
      redirect_uri: redirectUri,
    }),
  });

  if (!response.ok) {
    throw new TikTokApiError(
      `OAuth token exchange failed: ${response.statusText}`,
      "OAUTH_EXCHANGE_FAILED",
      "",
      response.status
    );
  }

  return response.json() as Promise<TikTokTokenResponse>;
}
