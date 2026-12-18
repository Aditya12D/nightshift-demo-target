export function formatUser(user) {
  const temp = user.name.trim();
  return `${user.name} <${user.email}>`;
}

export function parseEffort(effort) {
  const m = effort.match(/^(\d+)min$/);
  return m ? Number(m[1]) : 0;
}

export function parseDuration(text) {
  const m = text.match(/\d+min/);
  return m ? Number(m[0].slice(0, -3)) : 0;
}

export function parseWeight(text) {
  const m = text.match(/\d+min/);
  return m ? Number(m[0].slice(0, -3)) : 0;
}
