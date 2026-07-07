const HEYGEN_API_BASE = 'https://api.heygen.com';

export interface HeyGenVideoRequest {
  video_inputs: Array<{
    character: {
      type: 'avatar';
      avatar_id: string;
      avatar_style: 'normal';
    };
    voice: {
      type: 'text';
      input_text: string;
      voice_id: string;
    };
    background: {
      type: 'color';
      value: string;
    };
  }>;
  dimension: {
    width: number;
    height: number;
  };
}

export async function createHeyGenVideo(script: string, avatarId: string, voiceId: string) {
  const response = await fetch(`${HEYGEN_API_BASE}/v2/video/generate`, {
    method: 'POST',
    headers: {
      'X-Api-Key': process.env.HEYGEN_API_KEY!,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      video_inputs: [{
        character: {
          type: 'avatar',
          avatar_id: avatarId,
          avatar_style: 'normal',
        },
        voice: {
          type: 'text',
          input_text: script,
          voice_id: voiceId,
        },
        background: {
          type: 'color',
          value: '#ffffff',
        },
      }],
      dimension: {
        width: 1080,
        height: 1920,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`HeyGen API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.data.video_id;
}

export async function getHeyGenVideoStatus(videoId: string) {
  const response = await fetch(`${HEYGEN_API_BASE}/v1/video_status.get?video_id=${videoId}`, {
    headers: {
      'X-Api-Key': process.env.HEYGEN_API_KEY!,
    },
  });

  if (!response.ok) {
    throw new Error(`HeyGen status error: ${response.statusText}`);
  }

  const data = await response.json();
  return {
    status: data.data.status,
    videoUrl: data.data.video_url,
    error: data.data.error,
  };
}

export async function listHeyGenAvatars() {
  const response = await fetch(`${HEYGEN_API_BASE}/v2/avatars`, {
    headers: {
      'X-Api-Key': process.env.HEYGEN_API_KEY!,
    },
  });

  if (!response.ok) {
    throw new Error(`HeyGen avatars error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.data.avatars;
}
