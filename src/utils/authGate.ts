// Casual front-door access gate using salted SHA-256 (client-side only;
// note that GitHub Pages serves static assets publicly and has no server-side auth).

const AUTH_SALT = '68ee26a05a9ed72370ced81fe55c657c';
const USERNAME_HASH = 'e0190888d7bf457cac304f3b0514a05d6f48e0ce2c5e8279344f984c8216c607';
const PASSWORD_HASH = '06b52472ddb2fd511b6ec1e884c5171ba1e41c1468842d51bcd68ccd63e99102';

async function sha256Hex(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function verifyCredentials(username: string, password: string): Promise<boolean> {
  if (typeof crypto === 'undefined' || !crypto.subtle) {
    return false;
  }
  const uHash = await sha256Hex(`${AUTH_SALT}:${username.trim().toLowerCase()}`);
  const pHash = await sha256Hex(`${AUTH_SALT}:${password.trim()}`);
  return uHash === USERNAME_HASH && pHash === PASSWORD_HASH;
}
