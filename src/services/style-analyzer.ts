import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export interface StyleDNA {
  cutStyle?: string;
  pacing?: string;
  colorPalette?: string[];
  musicStyle?: string;
  textStyle?: string;
  typography?: string;
  aspectRatio?: string;
  durationRange?: string;
  hookPattern?: string;
  transitionStyle?: string;
}

export interface PreviewExample {
  title: string;
  hook: string;
  body: string;
  cta: string;
  styleNotes: string;
}

const ANALYSIS_PROMPT = `You are a professional video and visual content analyst. Analyze the content at the provided URL and extract its complete style DNA.

Examine and extract these specific attributes:

1. **Cut Style**: How are shots/cuts done? (e.g., jump cuts, smooth dissolves, hard cuts, match cuts)
2. **Pacing**: Overall rhythm and tempo (e.g., fast-paced rapid cuts, slow cinematic, medium-paced conversational)
3. **Color Palette**: Dominant colors and color grading style. Return as hex codes array (3-6 colors).
4. **Music Style**: Type and mood of audio/music (e.g., upbeat electronic, ambient, no music with voiceover)
5. **Text Style**: How text overlays are used (e.g., bold captions, minimal lower thirds, animated kinetic typography)
6. **Typography**: Font characteristics (e.g., sans-serif bold, handwritten, modern geometric)
7. **Aspect Ratio**: Primary format (e.g., 9:16 vertical, 16:9 horizontal, 1:1 square)
8. **Duration Range**: Typical content length (e.g., 15-30s, 60-90s, 3-5min)
9. **Hook Pattern**: How the first 3 seconds grab attention (e.g., provocative question, visual shock, text overlay statement)
10. **Transition Style**: How scenes transition (e.g., whip pans, zoom transitions, fade to black, cut on action)

Respond ONLY with a valid JSON object with these exact keys:
cutStyle, pacing, colorPalette (array of hex strings), musicStyle, textStyle, typography, aspectRatio, durationRange, hookPattern, transitionStyle

No markdown, no explanation, just the JSON object.`;

const PREVIEW_PROMPT_TEMPLATE = `You are a professional content creator. Using the following style DNA, generate 3 example content pieces for the topic: "{topic}"

Style DNA:
- Cut Style: {cutStyle}
- Pacing: {pacing}
- Color Palette: {colorPalette}
- Music Style: {musicStyle}
- Text Style: {textStyle}
- Typography: {typography}
- Aspect Ratio: {aspectRatio}
- Duration Range: {durationRange}
- Hook Pattern: {hookPattern}
- Transition Style: {transitionStyle}

For each content piece, provide:
1. title - A short descriptive title
2. hook - The attention-grabbing opening (first 3 seconds)
3. body - The main content script/description
4. cta - Call to action
5. styleNotes - How this specific piece applies the style DNA

Respond ONLY with a valid JSON array of 3 objects with keys: title, hook, body, cta, styleNotes.
No markdown, no explanation, just the JSON array.`;

export async function analyzeUrl(url: string): Promise<StyleDNA> {
  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 2048,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: ANALYSIS_PROMPT,
          },
          {
            type: 'image',
            source: {
              type: 'url',
              url,
            },
          },
        ],
      },
    ],
  });

  const textBlock = response.content.find((b) => b.type === 'text');
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('No text response from Claude');
  }

  return extractStyleDNA(textBlock.text);
}

export function extractStyleDNA(analysis: string): StyleDNA {
  const cleaned = analysis
    .replace(/```json\n?/g, '')
    .replace(/```\n?/g, '')
    .trim();

  const parsed = JSON.parse(cleaned);

  return {
    cutStyle: parsed.cutStyle ?? undefined,
    pacing: parsed.pacing ?? undefined,
    colorPalette: Array.isArray(parsed.colorPalette) ? parsed.colorPalette : undefined,
    musicStyle: parsed.musicStyle ?? undefined,
    textStyle: parsed.textStyle ?? undefined,
    typography: parsed.typography ?? undefined,
    aspectRatio: parsed.aspectRatio ?? undefined,
    durationRange: parsed.durationRange ?? undefined,
    hookPattern: parsed.hookPattern ?? undefined,
    transitionStyle: parsed.transitionStyle ?? undefined,
  };
}

export async function generatePreview(
  dna: StyleDNA,
  topic: string,
): Promise<PreviewExample[]> {
  const prompt = PREVIEW_PROMPT_TEMPLATE
    .replace('{topic}', topic)
    .replace('{cutStyle}', dna.cutStyle ?? 'N/A')
    .replace('{pacing}', dna.pacing ?? 'N/A')
    .replace('{colorPalette}', (dna.colorPalette ?? []).join(', ') || 'N/A')
    .replace('{musicStyle}', dna.musicStyle ?? 'N/A')
    .replace('{textStyle}', dna.textStyle ?? 'N/A')
    .replace('{typography}', dna.typography ?? 'N/A')
    .replace('{aspectRatio}', dna.aspectRatio ?? 'N/A')
    .replace('{durationRange}', dna.durationRange ?? 'N/A')
    .replace('{hookPattern}', dna.hookPattern ?? 'N/A')
    .replace('{transitionStyle}', dna.transitionStyle ?? 'N/A');

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  const textBlock = response.content.find((b) => b.type === 'text');
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('No text response from Claude');
  }

  const cleaned = textBlock.text
    .replace(/```json\n?/g, '')
    .replace(/```\n?/g, '')
    .trim();

  const parsed = JSON.parse(cleaned);

  if (!Array.isArray(parsed)) {
    throw new Error('Expected JSON array from Claude');
  }

  return parsed.map((item: Record<string, string>) => ({
    title: item.title ?? '',
    hook: item.hook ?? '',
    body: item.body ?? '',
    cta: item.cta ?? '',
    styleNotes: item.styleNotes ?? '',
  }));
}
