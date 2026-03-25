import Link from 'next/link';
import './page.scss';
import ico1 from '@/public/img/provide-1.svg';
import ico2 from '@/public/img/provide-2.svg';
import ico3 from '@/public/img/provide-3.svg';
import ico4 from '@/public/img/provide-4.svg';
import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';
import { Metadata } from 'next';
import { Main } from '@/components/v2/main/main';
import { Container } from '@/components/v2/container/container';

export const metadata: Metadata = {
  title: 'Партнерам компании Qlixmed | Сотрудничество',
  description:
    'Партнерская программа от компании qlixmed. Сотрудничество и гарантии для поставщиков медицинского оборудования 🚑Маркетплейс медицинских товаров №1 в Казахстане. 📞Закажите товары для медиков по телефону 8 800 070 70 72. 📦Бесплатная доставка при заказе от 100,000 тенге!',
};

export default function PartnersPage() {
  return (
    <Main>
      <Container>
        <Breadcrumbs />
        <div className={'flex flex-col gap-30'}>
          <h1 className={`title title-section`}>Партнерам</h1>

          <div className="potencial">
            <div className="wrapper">
              <h3 className="title">Уважаемые потенциальные партнеры!</h3>
              <div className="block">
                <span className="text  text_first">
                  В рамках стратегического развития нашего маркетплейса Qlixmed,
                  мы приглашаем к сотрудничеству производителей и поставщиков
                  медицинского оборудования и материалов. Наша платформа
                  предоставляет уникальную возможность расширить ваш рынок сбыта,
                  предлагая продукцию передовым медицинским учреждениям,
                  специалистам и частным лицам, стремящимся к обеспечению
                  высококачественного уровня здравоохранения.
                </span>
                <span className="text  text_sec">
                  Qlixmed гарантирует прозрачные и выгодные условия
                  сотрудничества, направленные на максимизацию вашего
                  коммерческого успеха на нашей платформе.
                </span>
              </div>
            </div>
          </div>

          <div className="provide">
            <div className="wrapper">
              <h3 className="title">Мы обеспечиваем:</h3>
              <div className="block_outer">
                <div className="block">
                  <img className="ico" src={ico1.src} alt=" qlixmed ico" />
                  <p className="text">
                    Доступ к обширной базе потенциальных клиентов,
                    заинтересованных в приобретении качественного медицинского
                    оборудования и материалов.
                  </p>
                </div>
                <div className="block">
                  <img className="ico" src={ico2.src} alt=" qlixmed ico" />
                  <p className="text">
                    Возможность представления вашей продукции в максимально
                    выгодном свете, благодаря нашим маркетинговым инструментам и
                    оптимизированной системе размещения товаров.
                  </p>
                </div>
                <div className="block">
                  <img className="ico" src={ico3.src} alt=" qlixmed ico" />
                  <p className="text">
                    Прозрачные и честные условия сотрудничества, включая
                    конкурентоспособные комиссионные ставки и четкие договорные
                    обязательства.
                  </p>
                </div>
                <div className="block">
                  <img className="ico" src={ico4.src} alt=" qlixmed ico" />
                  <p className="text">
                    Поддержку на каждом этапе сотрудничества, начиная с момента
                    подачи заявки и заканчивая послепродажным обслуживанием
                    клиентов.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mission">
            <div className="block">
              <p className="texttext_first">
                Мы приглашаем вас воспользоваться возможностью стать частью нашей
                растущей экосистемы. Для начала сотрудничества просим заполнить
                заявку на партнерство на нашем сайте. После рассмотрения вашей
                заявки наша команда свяжется с вами для обсуждения деталей
                потенциального сотрудничества.
              </p>
              <p className="text text_sec">
                С уважением,
                <br />
                Команда Qlixmed
              </p>
              <Link href="tel:+78000707072" className="btn btn-accent">
                Оставить заявку на сотрудничество
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Main>
  );
}
