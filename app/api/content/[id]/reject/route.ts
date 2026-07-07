import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/src/db";
import { contents } from "@/src/db/schema";
import { sendTelegramMessage } from "@/src/services/telegram";

const rejectSchema = z.object({
  reason: z.string().max(1000).optional(),
});

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const parsed = rejectSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.issues },
        { status: 400 }
      );
    }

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
      .set({ status: "rejected", updatedAt: new Date() })
      .where(eq(contents.id, id))
      .returning();

    const reasonText = parsed.data.reason
      ? `\n*Reason:* ${parsed.data.reason}`
      : "";

    await sendTelegramMessage(
      `❌ Content rejected\n\n*ID:* \`${id}\`\n*Platform:* ${existing.platform}\n*Type:* ${existing.type}${reasonText}`
    );

    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error("Content reject error:", error);
    return NextResponse.json(
      { error: "Failed to reject content" },
      { status: 500 }
    );
  }
}
