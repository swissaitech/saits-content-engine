const POSTIZ_API_URL = process.env.POSTIZ_API_URL || 'http://localhost:3001';
const POSTIZ_API_KEY = process.env.POSTIZ_API_KEY;

export interface PostizPost {
  id: string;
  content: string;
  mediaUrls?: string[];
  platform: 'instagram' | 'tiktok' | 'linkedin';
  scheduledAt?: string;
  status: 'draft' | 'scheduled' | 'published' | 'failed';
}

export interface CreatePostParams {
  content: string;
  mediaUrls?: string[];
  platform: 'instagram' | 'tiktok' | 'linkedin';
  scheduledAt?: string;
}

export async function createPost(params: CreatePostParams): Promise<PostizPost> {
  if (!POSTIZ_API_KEY) {
    throw new Error('POSTIZ_API_KEY not configured');
  }

  const response = await fetch(`${POSTIZ_API_URL}/api/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${POSTIZ_API_KEY}`,
    },
    body: JSON.stringify({
      content: params.content,
      mediaUrls: params.mediaUrls || [],
      platform: params.platform,
      scheduledAt: params.scheduledAt,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Postiz API error: ${error}`);
  }

  return response.json();
}

export async function getPost(postId: string): Promise<PostizPost> {
  if (!POSTIZ_API_KEY) {
    throw new Error('POSTIZ_API_KEY not configured');
  }

  const response = await fetch(`${POSTIZ_API_URL}/api/posts/${postId}`, {
    headers: {
      'Authorization': `Bearer ${POSTIZ_API_KEY}`,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Postiz API error: ${error}`);
  }

  return response.json();
}

export async function deletePost(postId: string): Promise<void> {
  if (!POSTIZ_API_KEY) {
    throw new Error('POSTIZ_API_KEY not configured');
  }

  const response = await fetch(`${POSTIZ_API_URL}/api/posts/${postId}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${POSTIZ_API_KEY}`,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Postiz API error: ${error}`);
  }
}

export async function listPosts(platform?: string): Promise<PostizPost[]> {
  if (!POSTIZ_API_KEY) {
    throw new Error('POSTIZ_API_KEY not configured');
  }

  const url = platform
    ? `${POSTIZ_API_URL}/api/posts?platform=${platform}`
    : `${POSTIZ_API_URL}/api/posts`;

  const response = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${POSTIZ_API_KEY}`,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Postiz API error: ${error}`);
  }

  return response.json();
}

export async function publishNow(postId: string): Promise<PostizPost> {
  if (!POSTIZ_API_KEY) {
    throw new Error('POSTIZ_API_KEY not configured');
  }

  const response = await fetch(`${POSTIZ_API_URL}/api/posts/${postId}/publish`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${POSTIZ_API_KEY}`,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Postiz API error: ${error}`);
  }

  return response.json();
}
