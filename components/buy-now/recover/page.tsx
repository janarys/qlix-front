'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import styles from '../page.module.scss';
import { Logo } from '@/components/ui/logo/logo';
import { Button } from '@/components/ui/button/button';
import { FormEvent, useState } from 'react';
import { post } from '@/helpers/fetcher';
import { setCookie } from 'cookies-next';
import { Snackbar } from '@/components/snackbar/snackbar';

export default function Recover() {
  const { push, back } = useRouter();
  const { get } = useSearchParams();
  const [isOpen, setOpen] = useState(false);

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [sms, setSms] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await post('v2/auth/password/recovery', {
      email: get('email'),
      password: password,
      password_confirmation: confirm,
      code: sms,
    });
    if (res.token) {
      setCookie('token', res.token);
      push('/profile');
    }
    if (res.message === 'The email has already been taken.') {
      setOpen(true);
    }
  };

  return (
    <main className={`section container sign ${styles.container}`}>
      <form className={`form ${styles.form}`} onSubmit={submit}>
        <Logo classNames={'sign__logo'} />
        <div className={styles.header}>
          <span className={styles.back} onClick={back}>
            Назад
          </span>
          <h3 className={`form__title `}>Задайте пароль</h3>
          <span>
            Мы отправили код сообщением. Новый пароль будет использоваться для
            входа в аккаунт.
          </span>
        </div>

        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className={`input ${styles.input}`}
          placeholder="Пароль"
        />
        <input
          type="password"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          className={`input ${styles.input}`}
          placeholder="Подтвердите пароль"
        />
        <input
          value={sms}
          onChange={e => setSms(e.target.value)}
          className={`input ${styles.input}`}
          placeholder="SMS-код"
        />

        <Button
          disabled={
            password.length < 6 || password !== confirm || sms.length !== 4
          }
          type="submit"
          classNames={styles.button}
        >
          Войти
        </Button>
      </form>
      <Snackbar
        setOpen={setOpen}
        open={isOpen}
        message={'Пользователь с таким e-mail уже зарегестрирован'}
        type={'warning'}
      />
    </main>
  );
}
