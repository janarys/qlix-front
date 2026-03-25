'use client'
import { post } from '@/helpers/fetcher';
import { useState } from 'react';
import { PhoneInput } from '../phone-input/phone-input';
import styles from './profile.module.scss';
export function Profile({ data }: any) {
  const empty = '----------';
  const [first_name, setFirstName] = useState(data.first_name);
  const [company_name, setCompanyName] = useState(data.company_name);
  const [bin, setBin] = useState(data.legal_id);
  const [phone, setPhone] = useState(data.phone);
  const [email, setEmail] = useState(data.email);
  const [address, setAddress] = useState(data.address);
  const [isEdit, setEdit] = useState(false);

  const submit = async () => {
    const res = await post(`v1/profile`, {
      first_name: first_name,
      email: email,
      company_name: company_name,
      legal_id: bin,
      address: address,
      phone: phone,
    });
    if (res.id) {
      setEdit(false);
    } else {
      alert('Что то пошло не так');
    }
  };

  return (
    <main className={styles.container}>
      <div>
        <h2>Учетные данные</h2>
      </div>
      <div className={styles.contentBlock}>
        <div>
          <div className={styles.row}>
            <span>ФИО</span>
            <input
              className={isEdit ? 'input' : ''}
              value={first_name ?? ''}
              placeholder={empty}
              onChange={e => (isEdit ? setFirstName(e.target.value) : null)}
            />
          </div>
          <div className={styles.row}>
            <span>Название компании*</span>
            <input
              required
              className={isEdit ? 'input' : ''}
              value={company_name ?? ''}
              placeholder={empty}
              onChange={e => (isEdit ? setCompanyName(e.target.value) : null)}
            />
          </div>
          <div className={styles.row}>
            <span>БИН/ИИН*</span>
            <input
              className={isEdit ? 'input' : ''}
              value={bin ?? ''}
              placeholder={empty}
              onChange={e => (isEdit ? setBin(e.target.value) : null)}
            />
          </div>
        </div>
        <div>
          <div className={styles.row}>
            <span>Телефон</span>
            <PhoneInput
              className={isEdit ? 'input' : styles.noBorder}
              value={phone ?? ''}
              onChange={(e: any) => {
                if (isEdit) {
                  setPhone(e.target.value);
                } else {
                  null;
                }
              }}
            />
          </div>
          <div className={styles.row}>
            <span>Почта*</span>
            <input
              required
              className={isEdit ? 'input' : ''}
              value={email ?? ''}
              placeholder={empty}
              onChange={e => (isEdit ? setEmail(e.target.value) : null)}
            />
          </div>
          <div className={styles.row}>
            <span>Адрес*</span>
            <input
              required
              className={isEdit ? 'input' : ''}
              value={address ?? ''}
              placeholder={empty}
              onChange={e => (isEdit ? setAddress(e.target.value) : null)}
            />
          </div>
        </div>
      </div>
      <div className={styles.controls}>
        {!isEdit && (
          <button className={styles.button} onClick={() => setEdit(true)}>
            Изменить учетные данные
          </button>
        )}
        {isEdit && (
          <>
            <button
              disabled={!address || !company_name || !email}
              className={
                !address || !company_name || !email
                  ? `${styles.button} ${styles.disabled}`
                  : styles.button
              }
              onClick={submit}
            >
              Сохранить
            </button>
            <button className={styles.cancel} onClick={() => setEdit(false)}>
              Отменить
            </button>
          </>
        )}
      </div>
    </main>
  );
}
