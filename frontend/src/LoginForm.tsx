import { useState, type FormEvent } from 'react';
import { signIn, type Session } from './api.js';
import { Icon } from './Icons';

export function LoginForm({ onSignIn }: { onSignIn: (session: Session) => void }) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    const fields = new FormData(event.currentTarget);
    const username = String(fields.get('username')).trim();
    const password = String(fields.get('password'));
    if (!username) {
      setError('Введите логин.');
      return;
    }

    setBusy(true);
    setError('');
    try {
      const session = await signIn(username, password);
      if (session) {
        onSignIn(session);
      } else {
        setError('Неверный логин или пароль.');
      }
    } catch {
      setError('Не удалось войти. Попробуйте ещё раз.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="login-title">
      <h1 id="login-title">Вход в аккаунт</h1>
      <form className="login-form" onSubmit={submit} aria-busy={busy}>
        <div className="field">
          <label htmlFor="username">Логин</label>
          <div className="field__control">
            <span className="field__icon"><Icon name="account" /></span>
            <input id="username" name="username" autoComplete="username" autoCapitalize="none"
              spellCheck={false} maxLength={100} required />
          </div>
        </div>
        <div className="field">
          <label htmlFor="password">Пароль</label>
          <div className="field__control">
            <span className="field__icon"><Icon name="lock" /></span>
            <input id="password" name="password" type={passwordVisible ? 'text' : 'password'}
              autoComplete="current-password" required />
            <button type="button" className="icon-button" onClick={() => setPasswordVisible(!passwordVisible)}
              aria-label={passwordVisible ? 'Скрыть пароль' : 'Показать пароль'}>
              <Icon name={passwordVisible ? 'eyeOff' : 'eye'} />
            </button>
          </div>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="primary-button" disabled={busy}>
          {busy ? 'Вход…' : 'Войти'} <Icon name="arrow" />
        </button>
      </form>
    </section>
  );
}
