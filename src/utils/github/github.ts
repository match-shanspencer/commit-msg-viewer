import { Octokit } from "@octokit/rest";

const github = new Octokit({
  baseUrl: "https://git.i.mct360.com/api/v3",
  userAgent: "CommitLog-Insights-GitHub-App",
  auth: process.env.GITHUB_TOKEN,
  previews: ["cloak-preview"],
});

export default github;
