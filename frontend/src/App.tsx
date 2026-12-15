import { useEffect, useState } from 'react';
import { getSession, signOut, type Session } from './api.js';
import { Icon } from './Icons';
import { LoginForm } from './LoginForm';

export function App() {
  const [session, setSession] = useState<Session | null>();
  const [loadFailed, setLoadFailed] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [signingOut, setSigningOut] = useState(false);
  const [logoutError, setLogoutError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    getSession(controller.signal).then(setSession).catch(() => {
      if (!controller.signal.aborted) setLoadFailed(true);
    });
    return () => controller.abort();
  }, [loadAttempt]);

  async function logout() {
    setSigningOut(true);
    setLogoutError('');
    try {
      await signOut();
      setSession(null);
    } catch {
      setLogoutError('Не удалось выйти. Попробуйте ещё раз.');
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className={`layout${session ? ' layout--authenticated' : ''}`}>
      <header className="header">
        <div className="brand">
          <span className="brand__mark"><Icon name="languages" /></span>
          <span>Translator</span>
        </div>
        {session && (
          <button type="button" className="logout-button" onClick={logout} disabled={signingOut}>
            {signingOut ? 'Выход…' : 'Выход'} <Icon name="logout" />
          </button>
        )}
      </header>

      <main className="main">
        {session === undefined && (
          loadFailed ? (
            <section>
              <h1>Вход в аккаунт</h1>
              <p className="error" role="alert">Не удалось подключиться к серверу.</p>
              <button type="button" className="primary-button" onClick={() => {
                setLoadFailed(false);
                setLoadAttempt(loadAttempt + 1);
              }}>Повторить <Icon name="arrow" /></button>
            </section>
          ) : <p className="status" role="status">Загрузка…</p>
        )}
        {session === null && <LoginForm onSignIn={setSession} />}
        {session && (
          <section className="welcome" aria-labelledby="welcome-title">
            <h1 id="welcome-title">Добро пожаловать в <span>Translator!</span></h1>
            <p className="welcome__account">Вы вошли как <strong>{session.username}</strong></p>
            {logoutError && <p className="error" role="alert">{logoutError}</p>}
          </section>
        )}
      </main>

      <div className="artwork" aria-hidden="true">
        <img src="/language-keys.webp" alt="" width="1122" height="1402" />
      </div>
    </div>
  );
}
