import { Octokit } from "@octokit/rest";

const github = new Octokit({
  baseUrl: "https://git.i.mct360.com/api/v3",
  userAgent: "CommitLog-Insights-GitHub-App",
  auth: "e3564eb9720a5691fa94cc0605703e3e9b7f7c85",
  previews: ["cloak-preview"],
});

export default github;
