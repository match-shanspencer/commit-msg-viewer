import { Endpoints } from "@octokit/types";

export type CommitsPaginationsResults =
  Endpoints["GET /repos/{owner}/{repo}/commits"]["response"]["data"];

export type CommitType = CommitsPaginationsResults[0];
