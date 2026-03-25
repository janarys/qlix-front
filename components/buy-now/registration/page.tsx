'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import styles from '../page.module.scss';
import { Logo } from '@/components/ui/logo/logo';
import { Button } from '@/components/ui/button/button';
import { FormEvent, useState } from 'react';
import { post } from '@/helpers/fetcher';
import { setCookie } from 'cookies-next';
import { Snackbar } from '@/components/snackbar/snackbar';
import { CheckRadio } from '@/components/ui/CheckRadio';
import Link from 'next/link';
import { PhoneInput } from '@/components/phone-input/phone-input';
import { cleanPhone } from '@/helpers/clean-phone';
export default function Registration() {
  const { push, back } = useRouter();
  const { get } = useSearchParams();
  const [isOpen, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [referal, setReferal] = useState('');

  const [privacyChecked, setPrivacyChecked] = useState(false);
  const [smsChecked, setSmsChecked] = useState(false);
  const [buyer, setBuyer] = useState(false);
  const [seller, setSeller] = useState(false);

  const onPrivacyChange = () => {
    setPrivacyChecked(!privacyChecked);
  };

  const onSmsChange = () => {
    setSmsChecked(!smsChecked);
  };

  const type = () => {
    return Boolean(buyer || seller);
  };

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [sms, setSms] = useState('');
  const [phone, setPhone] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await post('v2/auth/register', {
      email: get('email'),
      password: password,
      password_confirmation: confirm,
      phone: cleanPhone(phone),
      code: sms,
      company_name: name,
      is_seller: seller,
      is_customer: buyer,
      referral_code: referal,
    });
    if (res.token) {
      setCookie('token', res.token);
      push('/profile');
    }
    if (res.message === 'The phone has already been taken.') {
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
          required
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          className={`input ${styles.input}`}
          placeholder="Название компании*"
        />
        <PhoneInput
          value={phone}
          onChange={setPhone}
          className={`input ${styles.input}`}
        />
        <input
          required
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className={`input ${styles.input}`}
          placeholder="Пароль мин.6 символ"
        />
        <input
          required
          type="password"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          className={`input ${styles.input}`}
          placeholder="Подтвердите пароль*"
        />
        <input
          type="text"
          value={referal}
          onChange={e => setReferal(e.target.value)}
          className={`input ${styles.input}`}
          placeholder="Реферальный код"
        />
        <input
          required
          value={sms}
          onChange={e => setSms(e.target.value)}
          className={`input ${styles.input}`}
          placeholder="Код подтверждения*"
        />

        <div className={styles.userType}>
          <span>Вы являетесь:</span>
          <CheckRadio
            type={'checkbox'}
            checked={buyer}
            onChange={() => setBuyer((old: any) => !old)}
            required={false}
            label={<>покупатель</>}
            classNames={undefined}
            textClassName={undefined}
            customClassName={undefined}
            value={undefined}
          />
          <CheckRadio
            type={'checkbox'}
            checked={seller}
            onChange={() => setSeller((old: any) => !old)}
            required={false}
            label={<>продавец</>}
            classNames={undefined}
            textClassName={undefined}
            customClassName={undefined}
            value={undefined}
          />
        </div>

        <div>
          <CheckRadio
            type={'checkbox'}
            checked={privacyChecked}
            onChange={onPrivacyChange}
            required={true}
            label={
              <>
                Соглашаюсь с{' '}
                <Link
                  className={'checkbox-radio-link link link-accent'}
                  href={'#'}
                >
                  условиями пользования сервисов Qlixmed
                </Link>{' '}
                и{' '}
                <Link
                  className={'checkbox-radio-link link link-accent'}
                  href={'#'}
                >
                  условиями обработки персональных данных
                </Link>
              </>
            }
            classNames={undefined}
            textClassName={undefined}
            customClassName={undefined}
            value={undefined}
          />
          <CheckRadio
            type={'checkbox'}
            checked={smsChecked}
            onChange={onSmsChange}
            required={false}
            label={
              <>
                Соглашаюсь на{' '}
                <Link
                  className={'checkbox-radio-link link link-accent'}
                  href={'#'}
                >
                  получение сообщений рекламного характера
                </Link>
              </>
            }
            classNames={undefined}
            textClassName={undefined}
            customClassName={undefined}
            value={undefined}
          />
        </div>

        <Button
          disabled={
            cleanPhone(phone).length !== 11 ||
            password.length < 6 ||
            password !== confirm ||
            sms.length !== 4 ||
            !privacyChecked ||
            !type() ||
            !name
          }
          type="submit"
          classNames={styles.button}
        >
          Зарегестрироватся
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
