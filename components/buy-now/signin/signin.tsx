'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import styles from '../buy-now.module.scss';
import { Logo } from '@/components/ui/logo/logo';
import { Button } from '@/components/ui/button/button';
import { FormEvent, useState } from 'react';
import { post } from '@/helpers/fetcher';
import { Snackbar } from '@/components/snackbar/snackbar';
import { setCookie } from 'cookies-next';

export function Signin({ email, product }: { email: string; product: any }) {
  const { push, back } = useRouter();
  const { get } = useSearchParams();
  const [isOpen, setOpen] = useState(false);

  const [password, setPassword] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await post('v2/auth/login', {
      email: email,
      password,
    });

    if (res.token) {
      setCookie('token', res.token);
      setCookie('email', res.email);

      const response = await post('v1/order', {
        product_id: product.id,
        quantity: ``,
      });

      if ((response.message = 'Order created successfully')) {
        setCookie('cart', JSON.stringify([]));
        push('/orders');
      }
    }

    if (res.message === 'Unauthorized') {
      setOpen(true);
    }
  };

  return (
    <main className={`section container sign ${styles.container}`}>
      <div className={styles.product}>
        <img src={product.images[0].path} alt="" />
        <div>
          <p>{product.price ? product.price : 'Цена по запросу'}</p>
          <h4>{product.product_name}</h4>
          <div>
            <span>Код товара: {product.sku}</span>
            <span>{product.sellers[0].name}</span>
          </div>
        </div>
      </div>
      <form className={`form ${styles.form}`} onSubmit={submit}>
        <div className={styles.header}>
          <div className={styles.titleContainer}>
            <h3 className={`form__title`}>Введите пароль</h3>
            <span
              className={styles.back}
              onClick={() => push(`/login/recover?email=${email}`)}
            >
              Забыли пароль?
            </span>
          </div>
        </div>
        <input
          className="input"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <Button
          disabled={password.length < 6}
          type="submit"
          classNames={styles.button}
        >
          Войти
        </Button>
      </form>
      <Snackbar
        open={isOpen}
        message={'Неверный пароль'}
        type={'error'}
        setOpen={setOpen}
      />
    </main>
  );
}
