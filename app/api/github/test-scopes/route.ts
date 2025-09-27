import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const accessToken = searchParams.get("accessToken");

  if (!accessToken) {
    return NextResponse.json({ error: "Missing access token" }, { status: 400 });
  }

  try {
    // Test user endpoint
    const userResponse = await fetch(`https://api.github.com/user`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github.v3+json",
      },
    });

    // Test repos endpoint
    const reposResponse = await fetch(`https://api.github.com/user/repos?sort=updated&per_page=5&type=all`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github.v3+json",
      },
    });

    const userData = userResponse.ok ? await userResponse.json() : null;
    const reposData = reposResponse.ok ? await reposResponse.json() : null;

    // Check what scopes we have
    const scopeHeader = userResponse.headers.get('x-oauth-scopes');
    
    return NextResponse.json({
      userEndpoint: {
        status: userResponse.status,
        ok: userResponse.ok,
        data: userData,
      },
      reposEndpoint: {
        status: reposResponse.status,
        ok: reposResponse.ok,
        repoCount: reposData?.length || 0,
        privateRepos: reposData?.filter((repo: any) => repo.private).length || 0,
      },
      scopes: scopeHeader?.split(', ') || [],
      accessTokenPrefix: accessToken.substring(0, 10) + "...",
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}