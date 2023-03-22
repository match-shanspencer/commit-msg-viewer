import { getCommitsFromGithubAsync } from "../../../repositories/commits";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export const GET = async (req: NextRequest) => {
  try {
    const repo = req.nextUrl.searchParams.get("repo") || undefined;
    const commits = await getCommitsFromGithubAsync(repo);

    return NextResponse.json(commits);
  } catch (err) {
    console.log(err);

    return new NextResponse("", {
      status: 400,
      statusText: (err as Error).toString(),
    });
  }
};
