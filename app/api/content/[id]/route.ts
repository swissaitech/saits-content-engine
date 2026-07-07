import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/src/db";
import { contents } from "@/src/db/schema";

const updateSchema = z.object({
  status: z
    .enum(["draft", "pending", "approved", "rejected", "posted"])
    .optional(),
  scheduledAt: z.string().datetime().nullable().optional(),
  hook: z.string().optional(),
  body: z.string().optional(),
  cta: z.string().optional(),
  script: z.string().nullable().optional(),
  mediaUrl: z.string().nullable().optional(),
  thumbnailUrl: z.string().nullable().optional(),
});

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const [content] = await db
      .select()
      .from(contents)
      .where(eq(contents.id, id))
      .limit(1);

    if (!content) {
      return NextResponse.json(
        { error: "Content not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: content });
  } catch (error) {
    console.error("Content get error:", error);
    return NextResponse.json(
      { error: "Failed to fetch content" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const parsed = updateSchema.safeParse(body);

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

    const updateData: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (parsed.data.status !== undefined)
      updateData.status = parsed.data.status;
    if (parsed.data.scheduledAt !== undefined)
      updateData.scheduledAt = parsed.data.scheduledAt
        ? new Date(parsed.data.scheduledAt)
        : null;
    if (parsed.data.hook !== undefined) updateData.hook = parsed.data.hook;
    if (parsed.data.body !== undefined) updateData.body = parsed.data.body;
    if (parsed.data.cta !== undefined) updateData.cta = parsed.data.cta;
    if (parsed.data.script !== undefined)
      updateData.script = parsed.data.script;
    if (parsed.data.mediaUrl !== undefined)
      updateData.mediaUrl = parsed.data.mediaUrl;
    if (parsed.data.thumbnailUrl !== undefined)
      updateData.thumbnailUrl = parsed.data.thumbnailUrl;

    const [updated] = await db
      .update(contents)
      .set(updateData)
      .where(eq(contents.id, id))
      .returning();

    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error("Content update error:", error);
    return NextResponse.json(
      { error: "Failed to update content" },
      { status: 500 }
    );
  }
}

export async function DELETE(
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

    await db.delete(contents).where(eq(contents.id, id));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Content delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete content" },
      { status: 500 }
    );
  }
}
