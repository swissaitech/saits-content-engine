import OpenAI from 'openai';

const deepseek = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: 'https://api.deepseek.com',
});

export interface GenerateContentParams {
  topic: string;
  brandTone: string;
  brandVoice: string;
  targetAudience: string;
  platform: 'instagram' | 'tiktok' | 'linkedin';
  designKitDNA?: {
    hookPattern?: string;
    pacing?: string;
    textStyle?: string;
  };
}

export interface GeneratedContent {
  hook: string;
  body: string;
  cta: string;
  caption: string;
  hashtags: string[];
  script?: string;
}

export async function generateContent(params: GenerateContentParams): Promise<GeneratedContent> {
  const platformGuidelines = {
    instagram: 'Max 2200 chars caption, 30 hashtags, engaging hook in first line',
    tiktok: 'Max 300 chars, trending hook, casual tone, 3-5 hashtags',
    linkedin: 'Professional tone, 1300 chars max, thought leadership, 3-5 hashtags',
  };

  const prompt = `Create social media content for ${params.platform}.

Brand Context:
- Tone: ${params.brandTone}
- Voice: ${params.brandVoice}
- Target Audience: ${params.targetAudience}

Topic: ${params.topic}

${params.designKitDNA ? `Style Guidelines:
- Hook Pattern: ${params.designKitDNA.hookPattern || 'N/A'}
- Pacing: ${params.designKitDNA.pacing || 'N/A'}
- Text Style: ${params.designKitDNA.textStyle || 'N/A'}` : ''}

Platform Rules: ${platformGuidelines[params.platform]}

Generate:
1. Hook (attention-grabbing first line)
2. Body (main content)
3. CTA (call to action)
4. Caption (full post text)
5. Hashtags (array of relevant tags)
${params.platform === 'tiktok' ? '6. Script (for video, 15-60 seconds)' : ''}

Return as JSON object.`;

  const completion = await deepseek.chat.completions.create({
    model: 'deepseek-chat',
    messages: [
      { role: 'system', content: 'You are an expert social media content creator. Return only valid JSON.' },
      { role: 'user', content: prompt }
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  });

  const response = completion.choices[0].message.content;
  if (!response) throw new Error('No response from DeepSeek');

  return JSON.parse(response) as GeneratedContent;
}

export async function analyzeStyleDNA(url: string, mediaType: 'image' | 'video'): Promise<any> {
  const prompt = `Analyze this ${mediaType} URL and extract style DNA for content replication:

URL: ${url}

Extract:
- cut_style (editing style, transitions)
- pacing (fast/medium/slow, rhythm)
- color_palette (dominant colors, mood)
- music_style (genre, BPM, mood)
- text_style (typography, animations)
- hook_pattern (first 3 seconds structure)
- aspect_ratio (format)
- duration_range (length)
- transition_style (cuts, fades, effects)

Return as JSON object.`;

  const completion = await deepseek.chat.completions.create({
    model: 'deepseek-chat',
    messages: [
      { role: 'system', content: 'You are a video/image style analyst. Return only valid JSON.' },
      { role: 'user', content: prompt }
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  });

  const response = completion.choices[0].message.content;
  if (!response) throw new Error('No response from DeepSeek');

  return JSON.parse(response);
}
