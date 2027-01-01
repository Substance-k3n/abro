/** Today as YYYY-MM-DD in the viewer's own time zone. Not
 * `toISOString()`, which gives the UTC day: in Addis Ababa (UTC+3) that
 * is still yesterday until 3am. */
export function todayISO(now = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
