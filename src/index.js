/** Format JSON text with consistent indentation. Throws a SyntaxError for invalid JSON. */
export function formatJson(input, indent = 2) {
  if (!Number.isInteger(indent) || indent < 0 || indent > 10) {
    throw new RangeError('indent must be an integer between 0 and 10');
  }
  return JSON.stringify(JSON.parse(input), null, indent);
}

/** Validate JSON text and return a small result object. */
export function validateJson(input) {
  try {
    JSON.parse(input);
    return { valid: true, error: null };
  } catch (error) {
    return { valid: false, error: error.message };
  }
}

/** Convert a string into a URL-friendly slug. */
export function slugify(value) {
  return String(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Compare required keys in an env example file with a supplied environment object. */
export function checkEnv(exampleText, env = process.env) {
  const required = exampleText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#') && line.includes('='))
    .map((line) => line.slice(0, line.indexOf('=')).trim())
    .filter(Boolean);
  const missing = [...new Set(required)].filter((key) => env[key] === undefined || env[key] === '');
  return { ok: missing.length === 0, required: [...new Set(required)], missing };
}
