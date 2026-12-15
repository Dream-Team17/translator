/** @typedef {{ username: string }} Session */
/** @typedef {{ headerName: string, token: string }} CsrfToken */

/** @param {AbortSignal} [signal] @returns {Promise<Session | null>} */
export async function getSession(signal) {
  const response = await fetch('/api/session', { signal });
  if (response.status === 401) {
    return null;
  }
  if (!response.ok) {
    throw new Error('Session request failed');
  }
  return response.json();
}

/** @param {string} path @param {URLSearchParams} [body] */
async function postWithCsrf(path, body) {
  const response = await fetch('/api/csrf');
  if (!response.ok) {
    throw new Error('CSRF token request failed');
  }
  /** @type {CsrfToken} */
  const { headerName, token } = await response.json();
  return fetch(path, { method: 'POST', headers: { [headerName]: token }, body });
}

/** @param {string} username @param {string} password */
export async function signIn(username, password) {
  const response = await postWithCsrf('/api/login', new URLSearchParams({ username, password }));
  if (response.status === 401) {
    return null;
  }
  if (!response.ok) {
    throw new Error('Sign-in request failed');
  }
  const session = await getSession();
  if (!session) {
    throw new Error('The authenticated session could not be restored');
  }
  return session;
}

export async function signOut() {
  const response = await postWithCsrf('/api/logout');
  if (!response.ok) {
    throw new Error('Sign-out request failed');
  }
}
