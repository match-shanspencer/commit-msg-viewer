const COMMITIZEN_REGEX =
  /(feat|fix|chore|docs|refactor|revert|test|server|build|migration)\s?\(.*?\):?/i;
const JIRA_REGEX =
  /\[?\.?(COREWEB|API|IOS|ANDROID|OTAND|STIRAND)-[0-9]+\.?\]?:?/gi;

export default function parseMessage(message?: string) {
  const msg = {
    original: "",
    firstLine: "",
    firstLineSanitized: "",
    otherLines: [""],
  };

  if (!message) {
    return msg;
  }

  const [commit, ...extended] = message.split("\n").filter(Boolean);

  msg.original = message;
  msg.firstLine = commit;
  msg.firstLineSanitized = commit
    .trim()
    .replace(JIRA_REGEX, "")
    .replace(COMMITIZEN_REGEX, "");
  msg.otherLines = extended;

  return msg;
}
