// Seeded safe tech debt for the Night Shift unattended run.
// These unanchored quantified groups are flagged as javascript:S8786
// (super-linear backtracking) and are safe, scoped auto-fixes.

export function parseMinutes(text) {
  const m = text.match(/(\d+)min/);
  return m ? Number(m[1]) : 0;
}

export function parseSeconds(text) {
  const m = text.match(/(\d+)sec/);
  return m ? Number(m[1]) : 0;
}
