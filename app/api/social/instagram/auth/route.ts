import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const META_OAUTH_URL = "https://api.instagram.com/oauth/authorize";
const META_TOKEN_URL = "https://api.instagram.com/oauth/access_token";
const LONG_LIVED_TOKEN_URL =
  "https://graph.facebook.com/v21.0/access_token";

const callbackSchema = z.object({
  code: z.string().min(1),
});

export async function GET() {
  const appId = process.env.INSTAGRAM_APP_ID;
  const redirectUri = process.env.INSTAGRAM_REDIRECT_URI;

  if (!appId || !redirectUri) {
    return NextResponse.json(
      { error: "Instagram OAuth not configured" },
      { status: 500 }
    );
  }

  const params = new URLSearchParams({
    client_id: appId,
    redirect_uri: redirectUri,
    scope:
      "instagram_business_basic,instagram_business_content_publish,instagram_business_manage_insights",
    response_type: "code",
  });

  const authUrl = `${META_OAUTH_URL}?${params.toString()}`;

  return NextResponse.json({ data: { authUrl } });
}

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

    const appId = process.env.INSTAGRAM_APP_ID;
    const appSecret = process.env.INSTAGRAM_APP_SECRET;
    const redirectUri = process.env.INSTAGRAM_REDIRECT_URI;

    if (!appId || !appSecret || !redirectUri) {
      return NextResponse.json(
        { error: "Instagram OAuth not configured" },
        { status: 500 }
      );
    }

    const shortLivedResponse = await fetch(META_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: appId,
        client_secret: appSecret,
        grant_type: "authorization_code",
        redirect_uri: redirectUri,
        code: parsed.data.code,
      }),
    });

    if (!shortLivedResponse.ok) {
      const errorBody = await shortLivedResponse.text();
      throw new Error(`Token exchange failed: ${errorBody}`);
    }

    const shortLivedData = (await shortLivedResponse.json()) as {
      access_token: string;
      user_id: string;
    };

    const longLivedResponse = await fetch(
      `${LONG_LIVED_TOKEN_URL}?${new URLSearchParams({
        grant_type: "fb_exchange_token",
        client_id: appId,
        client_secret: appSecret,
        fb_exchange_token: shortLivedData.access_token,
      }).toString()}`
    );

    if (!longLivedResponse.ok) {
      const errorBody = await longLivedResponse.text();
      throw new Error(`Long-lived token exchange failed: ${errorBody}`);
    }

    const longLivedData = (await longLivedResponse.json()) as {
      access_token: string;
      token_type: string;
      expires_in: number;
    };

    return NextResponse.json({
      data: {
        accessToken: longLivedData.access_token,
        tokenType: longLivedData.token_type,
        expiresIn: longLivedData.expires_in,
        igUserId: shortLivedData.user_id,
      },
    });
  } catch (error) {
    console.error("Instagram auth error:", error);
    return NextResponse.json(
      { error: "Failed to authenticate with Instagram" },
      { status: 500 }
    );
  }
}
