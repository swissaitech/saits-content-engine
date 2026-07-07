const INSTAGRAM_API_BASE = "https://graph.facebook.com/v21.0";

export interface InstagramMediaParams {
  accessToken: string;
  igUserId: string;
  mediaType: "IMAGE" | "VIDEO" | "REELS" | "CAROUSEL";
  mediaUrl: string;
  caption: string;
  isCarouselItem?: boolean;
}

export interface InstagramCarouselParams {
  accessToken: string;
  igUserId: string;
  caption: string;
  children: Array<{
    mediaType: "IMAGE" | "VIDEO";
    mediaUrl: string;
  }>;
}

export interface InstagramContainerStatus {
  id: string;
  status_code: string;
  status?: string;
}

export interface InstagramMediaInsights {
  id: string;
  insights: {
    data: Array<{
      name: string;
      period: string;
      values: Array<{ value: number; end_time: string }>;
      title: string;
      description: string;
    }>;
  };
}

export interface InstagramPublishingLimit {
  data: Array<{
    quota_usage: number;
    config: {
      quota_total: number;
      quota_duration: number;
    };
  }>;
}

export interface InstagramTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

async function instagramRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = endpoint.startsWith("http")
    ? endpoint
    : `${INSTAGRAM_API_BASE}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `Instagram API error (${response.status}): ${errorBody}`
    );
  }

  return response.json() as Promise<T>;
}

export async function createMediaContainer(
  params: InstagramMediaParams
): Promise<string> {
  const { accessToken, igUserId, mediaType, mediaUrl, caption, isCarouselItem } =
    params;

  const body: Record<string, string> = {
    access_token: accessToken,
  };

  if (isCarouselItem) {
    body.is_carousel_item = "true";
  }

  if (mediaType === "IMAGE") {
    body.image_url = mediaUrl;
  } else if (mediaType === "VIDEO" || mediaType === "REELS") {
    body.media_type = "REELS";
    body.video_url = mediaUrl;
  }

  if (!isCarouselItem) {
    body.caption = caption;
  }

  const result = await instagramRequest<{ id: string }>(
    `/${igUserId}/media`,
    {
      method: "POST",
      body: new URLSearchParams(body).toString(),
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    }
  );

  return result.id;
}

export async function getContainerStatus(
  containerId: string,
  accessToken: string
): Promise<InstagramContainerStatus> {
  return instagramRequest<InstagramContainerStatus>(
    `/${containerId}?fields=status_code&access_token=${accessToken}`
  );
}

export async function waitForContainer(
  containerId: string,
  accessToken: string,
  maxAttempts = 30,
  intervalMs = 5000
): Promise<InstagramContainerStatus> {
  for (let i = 0; i < maxAttempts; i++) {
    const status = await getContainerStatus(containerId, accessToken);

    if (status.status_code === "FINISHED") {
      return status;
    }

    if (status.status_code === "ERROR") {
      throw new Error(
        `Container ${containerId} failed with status: ${status.status}`
      );
    }

    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }

  throw new Error(
    `Container ${containerId} did not finish within ${maxAttempts * intervalMs / 1000}s`
  );
}

export async function publishContainer(
  containerId: string,
  accessToken: string,
  igUserId: string
): Promise<string> {
  const body = new URLSearchParams({
    creation_id: containerId,
    access_token: accessToken,
  });

  const result = await instagramRequest<{ id: string }>(
    `/${igUserId}/media_publish`,
    {
      method: "POST",
      body: body.toString(),
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    }
  );

  return result.id;
}

export async function createCarouselContainer(
  params: InstagramCarouselParams
): Promise<string> {
  const { accessToken, igUserId, caption, children } = params;

  if (children.length < 2 || children.length > 10) {
    throw new Error("Carousel must have between 2 and 10 items");
  }

  const childIds: string[] = [];

  for (const child of children) {
    const childId = await createMediaContainer({
      accessToken,
      igUserId,
      mediaType: child.mediaType,
      mediaUrl: child.mediaUrl,
      caption: "",
      isCarouselItem: true,
    });

    await waitForContainer(childId, accessToken);
    childIds.push(childId);
  }

  const body = new URLSearchParams({
    caption,
    media_type: "CAROUSEL",
    children: childIds.join(","),
    access_token: accessToken,
  });

  const result = await instagramRequest<{ id: string }>(
    `/${igUserId}/media`,
    {
      method: "POST",
      body: body.toString(),
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    }
  );

  return result.id;
}

export async function getMediaInsights(
  mediaId: string,
  accessToken: string
): Promise<InstagramMediaInsights> {
  const metrics = [
    "engagement",
    "impressions",
    "reach",
    "saved",
    "likes",
    "comments",
    "shares",
  ].join(",");

  return instagramRequest<InstagramMediaInsights>(
    `/${mediaId}/insights?metric=${metrics}&access_token=${accessToken}`
  );
}

export async function getPublishingLimit(
  accessToken: string,
  igUserId: string
): Promise<InstagramPublishingLimit> {
  return instagramRequest<InstagramPublishingLimit>(
    `/${igUserId}/content_publishing_limit?fields=quota_usage,config&access_token=${accessToken}`
  );
}

export async function refreshToken(
  accessToken: string
): Promise<InstagramTokenResponse> {
  return instagramRequest<InstagramTokenResponse>(
    `/refresh_access_token?grant_type=ig_refresh_token&access_token=${accessToken}`
  );
}

export async function publishToInstagram(params: {
  accessToken: string;
  igUserId: string;
  mediaType: "IMAGE" | "VIDEO" | "REELS" | "CAROUSEL";
  mediaUrl: string;
  caption: string;
  carouselItems?: Array<{
    mediaType: "IMAGE" | "VIDEO";
    mediaUrl: string;
  }>;
}): Promise<string> {
  const { accessToken, igUserId, mediaType, mediaUrl, caption, carouselItems } =
    params;

  let containerId: string;

  if (mediaType === "CAROUSEL" && carouselItems?.length) {
    containerId = await createCarouselContainer({
      accessToken,
      igUserId,
      caption,
      children: carouselItems,
    });
  } else {
    containerId = await createMediaContainer({
      accessToken,
      igUserId,
      mediaType,
      mediaUrl,
      caption,
    });
  }

  await waitForContainer(containerId, accessToken);

  const publishedId = await publishContainer(
    containerId,
    accessToken,
    igUserId
  );

  return publishedId;
}
