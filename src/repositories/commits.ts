import github from "../utils/github/github";
import memcache from "../utils/cache/memcache";
import { CommitsPaginationsResults } from "../types";

const GIT_OWNER = process.env.GIT_OWNER;
const GIT_REPO = process.env.GIT_REPO;

const timeNow = new Date();
const timeOneMonthsAgo = new Date(timeNow.setMonth(timeNow.getMonth() - 1));
// const timeTwoWeeksAgo = new Date(timeNow.setDate(timeNow.getDate() - 14));
// const timeOneWeekAgo = new Date(timeNow.setDate(timeNow.getDate() - 7));

export async function getCommitsFromGithubAsync(
  repo = GIT_REPO,
  owner = GIT_OWNER
) {
  const cacheKey = `commits-${repo}`;

  const commitsFromCache = memcache.get<CommitsPaginationsResults>(cacheKey);

  if (commitsFromCache) {
    return commitsFromCache;
  }

  const results = await github.paginate<CommitsPaginationsResults[0]>(
    "/repos/{owner}/{repo}/commits",
    {
      owner: owner,
      repo: repo,
      since: timeOneMonthsAgo.toISOString(),
    }
  );

  const items = results.filter((item) => {
    // Ignore these commits
    if (
      /^(bumping version|pull latest translations|push files to crowdin|merge branch|.*merge conflict|fixing conflicts|Merge pull request)/i.test(
        item.commit.message
      )
    ) {
      return false;
    }

    if (item.commit.author?.name === "DevCoreWebBuild") {
      return false;
    }

    return true;
  });

  memcache.set(cacheKey, items);

  return items;
}
