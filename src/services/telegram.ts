import { Bot } from 'grammy';

const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN!);
const chatId = process.env.TELEGRAM_CHAT_ID!;

export async function sendTelegramMessage(text: string, media?: { type: 'photo' | 'video' | 'document'; url: string }) {
  try {
    if (media) {
      if (media.type === 'photo') {
        await bot.api.sendPhoto(chatId, media.url, { caption: text });
      } else if (media.type === 'video') {
        await bot.api.sendVideo(chatId, media.url, { caption: text });
      } else {
        await bot.api.sendDocument(chatId, media.url, { caption: text });
      }
    } else {
      await bot.api.sendMessage(chatId, text);
    }
    return { success: true };
  } catch (error) {
    console.error('Telegram send error:', error);
    return { success: false, error: String(error) };
  }
}

export async function sendContentDrop(content: {
  id: string;
  type: 'video' | 'image' | 'text';
  hook: string;
  body: string;
  platform: string;
  mediaUrl?: string;
}) {
  const message = `
🎬 *New Content Ready*

*Platform:* ${content.platform}
*Type:* ${content.type}

*Hook:*
${content.hook}

*Body:*
${content.body}

${content.mediaUrl ? `📎 [View Media](${content.mediaUrl})` : ''}

---
✅ Approve | ❌ Reject | ✏️ Edit
  `.trim();

  return sendTelegramMessage(message, content.mediaUrl ? {
    type: content.type === 'video' ? 'video' : 'photo',
    url: content.mediaUrl
  } : undefined);
}

bot.on('message', async (ctx) => {
  const text = ctx.message.text;
  
  if (text === '/start') {
    await ctx.reply('👋 SAITS Content Engine Bot\n\nCommands:\n/status - Check system status\n/queue - View pending content');
  } else if (text === '/status') {
    await ctx.reply('✅ System online\n📊 Dashboard: http://localhost:3000/dashboard');
  } else if (text === '/queue') {
    await ctx.reply('📭 No pending content\n\nCreate new content in the dashboard.');
  }
});

export { bot };
