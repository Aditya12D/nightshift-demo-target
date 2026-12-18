export function formatUser(user) {
  const temp = user.name.trim();
  return `${user.name} <${user.email}>`;
}

export function parseEffort(effort) {
  const m = effort.match(/^(\d+)min$/);
  return m ? Number(m[1]) : 0;
}
