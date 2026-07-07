import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getOAuthUrl, exchangeCodeForTokens, getProfile } from "@/src/services/social/linkedin";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const scopes = searchParams.get("scopes")?.split(",") || undefined;

    const authUrl = getOAuthUrl(scopes);

    return NextResponse.json({ url: authUrl });
  } catch (error) {
    console.error("LinkedIn auth URL error:", error);
    return NextResponse.json(
      { error: "Failed to generate OAuth URL" },
      { status: 500 }
    );
  }
}

const callbackSchema = z.object({
  code: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = callbackSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const tokens = await exchangeCodeForTokens(parsed.data.code);
    const profile = await getProfile(tokens.access_token);

    return NextResponse.json({
      data: {
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        expiresIn: tokens.expires_in,
        profile: {
          id: profile.id,
          firstName: profile.firstName,
          lastName: profile.lastName,
          urn: `urn:li:person:${profile.id}`,
        },
      },
    });
  } catch (error) {
    console.error("LinkedIn auth callback error:", error);
    return NextResponse.json(
      { error: "Failed to exchange code for tokens" },
      { status: 500 }
    );
  }
}
