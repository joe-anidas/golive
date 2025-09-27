import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const accessToken = searchParams.get("accessToken");
  const owner = searchParams.get("owner");
  const repo = searchParams.get("repo");

  if (!accessToken || !owner || !repo) {
    return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
  }

  try {
    const response = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/zipball`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/vnd.github.v3+json",
          'User-Agent': 'GitHub-Repo-Browser',
        },
      }
    );

    if (!response.ok) {
      console.error(`GitHub API Error: ${response.status} ${response.statusText}`);
      return NextResponse.json({ 
        error: `GitHub API Error: ${response.status} ${response.statusText}` 
      }, { status: response.status });
    }

    // Get the response as array buffer
    const arrayBuffer = await response.arrayBuffer();
    
    return new NextResponse(arrayBuffer, {
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${repo}.zip"`,
        'Content-Length': arrayBuffer.byteLength.toString(),
      },
    });
  } catch (error: any) {
    console.error("Download error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}