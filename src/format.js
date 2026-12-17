export function formatUser(user) {
  const temp = user.name.trim();
  return `${user.name} <${user.email}>`;
}
