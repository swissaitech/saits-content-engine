export interface HiggsfieldImageRequest {
  prompt: string;
  model?: string;
  width?: number;
  height?: number;
  style?: string;
}

export interface HiggsfieldVideoRequest {
  prompt: string;
  model?: string;
  duration?: number;
  imageUrl?: string;
}

export async function generateHiggsfieldImage(request: HiggsfieldImageRequest) {
  const mcpUrl = process.env.HIGGSFIELD_MCP_URL;
  
  if (!mcpUrl) {
    throw new Error('HIGGSFIELD_MCP_URL not configured');
  }

  const response = await fetch(mcpUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      method: 'tools/call',
      params: {
        name: 'generate_image',
        arguments: {
          prompt: request.prompt,
          model: request.model || 'gpt_image_2',
          width: request.width || 1024,
          height: request.height || 1024,
          style: request.style,
        },
      },
      id: Date.now(),
    }),
  });

  if (!response.ok) {
    throw new Error(`Higgsfield MCP error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.result.content[0].text;
}

export async function generateHiggsfieldVideo(request: HiggsfieldVideoRequest) {
  const mcpUrl = process.env.HIGGSFIELD_MCP_URL;
  
  if (!mcpUrl) {
    throw new Error('HIGGSFIELD_MCP_URL not configured');
  }

  const response = await fetch(mcpUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      method: 'tools/call',
      params: {
        name: 'generate_video',
        arguments: {
          prompt: request.prompt,
          model: request.model || 'seedance_2.0',
          duration: request.duration || 5,
          image_url: request.imageUrl,
        },
      },
      id: Date.now(),
    }),
  });

  if (!response.ok) {
    throw new Error(`Higgsfield MCP error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.result.content[0].text;
}
