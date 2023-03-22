"use client";
import React from "react";
import parseMessage from "@/utils/parseMessage";
import useCommits from "./useCommits";
import styles from "./page.module.css";

export default function CommitsPage() {
  const {
    populateData,
    goToRandomCommit,
    goToPrevCommit,
    goToNextCommit,
    commitIndex,
    commitHistory,
    changeRepo,
    repos,
    currentRepo,
    currentCommit,
    loading,
  } = useCommits();
  const [showAuthor, setShowAuthor] = React.useState(false);
  const [showRawMessage, setShowRawMessage] = React.useState(false);

  React.useEffect(() => {
    populateData();
  }, []);

  const handleRepoChange = React.useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const repo = e.target.options[e.target.selectedIndex].value;
      changeRepo(repo);
    },
    []
  );

  const toggleAuthor = React.useCallback(() => {
    setShowAuthor(!showAuthor);
  }, [showAuthor]);

  const toggleRawMessage = React.useCallback(() => {
    setShowRawMessage(!showRawMessage);
  }, [showRawMessage]);

  const isLastCommit = commitIndex >= commitHistory.length;
  const isFirstCommit = commitIndex <= 0;
  const hasCommit =
    currentCommit &&
    currentCommit.commit &&
    commitHistory.length > 0 &&
    !loading;

  const msg = parseMessage(currentCommit?.commit?.message);

  return (
    <main className={styles.main}>
      <div className={styles.commit}>
        <nav className={styles.navigation}>
          <div>
            <select onChange={handleRepoChange} value={currentRepo}>
              {repos.map((repo) => (
                <option key={repo} value={repo}>
                  {repo}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.buttons}>
            <button
              onClick={goToPrevCommit}
              disabled={isFirstCommit || loading}
            >
              Previous
            </button>
            <button onClick={goToRandomCommit} disabled={loading}>
              Random
            </button>
            <button onClick={goToNextCommit} disabled={isLastCommit || loading}>
              Next
            </button>
          </div>
        </nav>
        {hasCommit ? (
          <blockquote className={styles.msg}>
            <em>If applied, this commit will </em>
            {showRawMessage ? msg.firstLine : msg.firstLineSanitized}
            {msg.otherLines.map((line, i) => (
              <React.Fragment key={i}>
                <br />
                {line}
              </React.Fragment>
            ))}
            {showAuthor && (
              <small> - {currentCommit.commit.author?.name}</small>
            )}
          </blockquote>
        ) : (
          <blockquote className={styles.msg}>Loading..</blockquote>
        )}
        <footer className={styles.bottom}>
          <p>
            <small>
              <a
                href="https://chris.beams.io/posts/git-commit/"
                target="_blank"
                rel="noopener noreferrer"
              >
                How to write a commit message
              </a>
            </small>
          </p>

          <div className={styles.options}>
            <small>
              <label htmlFor="blame">
                &nbsp; Show author:
                <input name="blame" type="checkbox" onChange={toggleAuthor} />
              </label>
            </small>
            <small>
              <label htmlFor="rawMessage">
                &nbsp; Show raw message:
                <input
                  name="rawMessage"
                  type="checkbox"
                  onChange={toggleRawMessage}
                />
              </label>
            </small>
          </div>
        </footer>
        {/* sha: {currentCommit?.sha} */}
      </div>
    </main>
  );
}
