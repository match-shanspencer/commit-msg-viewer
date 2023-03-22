import React from "react";
import githubService from "../services/github-service";
import { CommitsPaginationsResults } from "@/types";

export default function useCommits() {
  const [commitIndex, setCommitIndex] = React.useState(0);
  const [commitHistory, setCommitHistory] =
    React.useState<CommitsPaginationsResults>([]);
  const [currentCommit, setCurrentCommit] =
    React.useState<CommitsPaginationsResults[0]>();
  const [currentRepo, setCurrentRepo] = React.useState("CoreWeb");
  const [loading, setLoading] = React.useState(false);

  const repos = [
    "AndroidDiscover_Domestic",
    "Core_API",
    "CoreWeb",
    "iOS_Domestic",
  ];

  const ret = {
    async populateData(repo?: string) {
      setLoading(true);
      const commits = await githubService.getCommits({ repo });

      if (commits.error) {
        return;
      }

      if (commits.data?.length === 0) {
        return;
      }

      setCommitIndex(0);
      setCommitHistory(commits.data);
      setCurrentCommit(commits.data[0]);
      setLoading(false);
    },
    goToRandomCommit() {
      const randomNumber = Math.floor(
        Math.random() * (commitHistory.length - 1)
      );
      const randomCommit = commitHistory[randomNumber];

      setCurrentCommit(randomCommit);
      setCommitIndex(randomNumber);
    },
    goToNextCommit() {
      const nextIndex = commitIndex + 1;

      if (nextIndex === commitHistory.length) {
        return;
      }

      setCommitIndex(nextIndex);
      setCurrentCommit(commitHistory[nextIndex]);
    },
    goToPrevCommit() {
      const nextIndex = commitIndex - 1;

      if (nextIndex < 0) {
        return;
      }

      setCurrentCommit(commitHistory[nextIndex]);
      setCommitIndex(nextIndex);
    },
    changeRepo(repo: string) {
      ret.populateData(repo);
      setCurrentRepo(repo);
    },
    loading,
    commitIndex,
    commitHistory,
    repos,
    currentCommit,
    currentRepo,
  };

  return ret;
}
