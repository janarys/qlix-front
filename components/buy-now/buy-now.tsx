'use client';

import { Button } from '@/components/ui/button/button';
import { post } from '@/helpers/fetcher';
import { useState } from 'react';
import styles from './buy-now.module.scss';
import { useRouter } from 'next/navigation';

export function BuyNow({ product }: any) {
  const { back } = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const submit = async (e: any) => {
    e.preventDefault();
    post(`v1/fastOrder`, {
      product_id: product.id,
      name: name,
      phone: phone,
      email: email,
    });
    back();
  };

  return (
    <main className={`section container sign ${styles.container}`}>
      <div className={styles.product}>
        <img src={product.images[0]?.path || "/img/placeholder.jpg"} alt="" />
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
          <h3 className={`form__title`}>
            Введите имя и контактную информацию (телефон или почту)
          </h3>
        </div>
        <input
          className="input"
          placeholder="Имя"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          className="input"
          value={phone}
          placeholder="Телефон"
          onChange={e => setPhone(e.target.value)}
        />
        <input
          className="input"
          value={email}
          placeholder="E-mail"
          onChange={e => setEmail(e.target.value)}
        />
        <Button
          disabled={name.length < 3 && (phone.length > 10 || email.length > 4)}
          type="submit"
          classNames={styles.button}
        >
          Потдвердить
        </Button>
      </form>
    </main>
  );
}
