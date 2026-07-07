import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/src/db";
import { contents } from "@/src/db/schema";
import { postingQueue } from "@/src/queues";
import { sendTelegramMessage } from "@/src/services/telegram";

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const [existing] = await db
      .select()
      .from(contents)
      .where(eq(contents.id, id))
      .limit(1);

    if (!existing) {
      return NextResponse.json(
        { error: "Content not found" },
        { status: 404 }
      );
    }

    const [updated] = await db
      .update(contents)
      .set({ status: "approved", updatedAt: new Date() })
      .where(eq(contents.id, id))
      .returning();

    if (existing.scheduledAt) {
      await postingQueue.add(
        "post",
        {
          contentId: id,
          platform: existing.platform,
          scheduledAt: existing.scheduledAt.toISOString(),
        },
        {
          delay: Math.max(
            0,
            existing.scheduledAt.getTime() - Date.now()
          ),
          attempts: 3,
          backoff: { type: "exponential", delay: 10_000 },
        }
      );
    }

    await sendTelegramMessage(
      `✅ Content approved\n\n*ID:* \`${id}\`\n*Platform:* ${existing.platform}\n*Type:* ${existing.type}${existing.scheduledAt ? `\n*Scheduled:* ${existing.scheduledAt.toISOString()}` : ""}`
    );

    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error("Content approve error:", error);
    return NextResponse.json(
      { error: "Failed to approve content" },
      { status: 500 }
    );
  }
}
