import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/src/db";
import { brands } from "@/src/db/schema";
import {
  getOAuthUrl,
  exchangeCodeForToken,
  getCreatorInfo,
  TikTokApiError,
} from "@/src/services/social/tiktok";

const callbackSchema = z.object({
  code: z.string().min(1),
  brandId: z.string().uuid(),
});

export async function GET() {
  try {
    const oauthUrl = getOAuthUrl();
    return NextResponse.json({ data: { url: oauthUrl } });
  } catch (error) {
    console.error("TikTok OAuth URL error:", error);
    return NextResponse.json(
      { error: "Failed to generate OAuth URL" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = callbackSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { code, brandId } = parsed.data;

    const [brand] = await db
      .select()
      .from(brands)
      .where(eq(brands.id, brandId))
      .limit(1);

    if (!brand) {
      return NextResponse.json({ error: "Brand not found" }, { status: 404 });
    }

    const tokenData = await exchangeCodeForToken(code);

    let username: string | undefined;
    try {
      const creatorInfo = await getCreatorInfo(tokenData.access_token);
      username = creatorInfo.user?.username;
    } catch {
      // creator info fetch is non-blocking
    }

    const existingAccounts = (brand.socialAccounts ?? {}) as Record<string, unknown>;

    const updatedAccounts = {
      ...existingAccounts,
      tiktok: {
        accessToken: tokenData.access_token,
        refreshToken: tokenData.refresh_token,
        expiresAt: Date.now() + tokenData.expires_in * 1000,
        refreshExpiresAt: Date.now() + tokenData.refresh_expires_in * 1000,
        openId: tokenData.open_id,
        scope: tokenData.scope,
        username,
      },
    };

    await db
      .update(brands)
      .set({
        socialAccounts: updatedAccounts,
        updatedAt: new Date(),
      })
      .where(eq(brands.id, brandId));

    return NextResponse.json({
      data: {
        connected: true,
        username,
        expiresIn: tokenData.expires_in,
        scope: tokenData.scope,
      },
    });
  } catch (error) {
    if (error instanceof TikTokApiError) {
      return NextResponse.json(
        {
          error: error.message,
          code: error.code,
          logId: error.logId,
        },
        { status: error.statusCode ?? 500 }
      );
    }

    console.error("TikTok auth error:", error);
    return NextResponse.json(
      { error: "Failed to authenticate with TikTok" },
      { status: 500 }
    );
  }
}
