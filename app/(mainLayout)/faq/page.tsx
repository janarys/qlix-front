import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';
import styles from './page.module.scss';
import { faqList } from '@/helpers/constants';
import { FaqItem } from '@/components/faq-item/faq-item';
import { Metadata } from 'next';
import { Main } from '@/components/v2/main/main';
import { Container } from '@/components/v2/container/container';

export const metadata: Metadata = {
  title: 'Вопросы и ответы | qlixmed.kz',
  description:
    'Ответы на интересующие вопросы. Регистрация, заказ, доставка, бренды и виды оборудования ,гарантии и сроки. 🚑Маркетплейс медицинских товаров №1 в Казахстане. 📞Закажите товары для медиков по телефону 8 800 070 70 72. 📦Бесплатная доставка при заказе от 100,000 тенге!',
};

export default function FaqPage() {
  return (
    <Main>
      <Container>
        <Breadcrumbs />
        <div className={'flex flex-col gap-30'}>
          <h1 className={`title title-section`}>Вопросы и ответы</h1>
          <ul className={styles.ul}>
            {faqList.map(({ title, text }, index) => (
              <FaqItem key={index} title={title} text={text} />
            ))}
          </ul>
        </div>
      </Container>
    </Main>
  );
}
