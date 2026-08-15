/**
 * Interprets whatever a table QR code contains.
 *
 * Table stickers normally encode `https://<site>/order?table=7`, but printed
 * codes get reused and re-generated, so we also accept a bare number or a
 * "Table 7" style string. Anything else is somebody else's QR code.
 *
 * Returns the table number ('' means takeaway / no table), or null if the code
 * isn't ours.
 */
export function parseTableCode(raw: string): string | null {
  const value = raw.trim();
  if (!value) return null;

  // A URL — ours if it points at the order route.
  if (/^https?:\/\//i.test(value)) {
    try {
      const url = new URL(value);
      if (!/\/order\/?$/.test(url.pathname)) return null;
      return normalise(url.searchParams.get('table') ?? '');
    } catch {
      return null;
    }
  }

  // Bare table number, e.g. "7" or "12".
  if (/^\d{1,3}$/.test(value)) return value;

  // "Table 7", "TABLE-12", "table:3"
  const labelled = value.match(/^table[\s:_-]*(\d{1,3})$/i);
  if (labelled) return labelled[1];

  return null;
}

function normalise(table: string) {
  const digits = table.trim();
  return /^\d{1,3}$/.test(digits) ? digits : '';
}
