import Link from 'next/link';
import './page.scss';
import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';

import { Metadata } from 'next';
import { Main } from '@/components/v2/main/main';
import { Container } from '@/components/v2/container/container';

export const metadata: Metadata = {
  title: 'О компании Qlixmed - миссия, преимущества',
  description:
    'Компания Qlixmed по продажде медицинского оборудования. Платформа для продажи и покупки товаров медицинского назначения 🚑Маркетплейс медицинских товаров №1 в Казахстане. 📞Закажите товары для медиков по телефону 8 800 070 70 72. 📦Бесплатная доставка при заказе от 100,000 тенге!',
};

export default function AboutPage() {
  return (
    <Main>
      <Container>
        <Breadcrumbs />
        <div className={'about flex flex-col gap-30'}>
          <h1 className={`title title-section`}>О Qlixmed</h1>
          <p>
            Добро пожаловать в Qlixmed, у нас покупка медицинского оборудования и
            материалов становится проще и доступнее для всех. <br /> Наша
            платформа создана, чтобы каждый мог без труда найти необходимое
            медицинское оборудование.
          </p>
          <div className="blockquote">
            <div className="block">
              <span className="title">Qlixmed</span>
              <span className="subtitle">
                Маркетплейс медицинских товаров №1 в Казахстане
              </span>
            </div>
          </div>
          <div className="text-block">
            <div className="block">
              <p className="first">
                Мы предлагаем широкий ассортимент товаров — от последних инноваций
                в медицинской технике до необходимых расходных материалов, все это
                доступно в одном месте.
              </p>
              <p className="sec">
                Мы стремимся обеспечить простоту и комфорт во всем. Наша платформа
                обладает интуитивно понятным интерфейсом, позволяя легко находить,
                сравнивать и заказывать товары, экономя ваше время и силы. При
                этом мы гарантируем безопасность и прозрачность сделок, делая вас
                полностью уверенными в каждой покупке.
              </p>
            </div>
          </div>

          <div className="advantage">
            <div className="wrapper">
              <h3 className="title">Наши преимущества</h3>
              <div className="block_outer">
                <div className="block">
                  <h5 className="block_title">Обширный ассортимент продукции</h5>
                  <p className="block_text">
                    наш каталог насчитывает более 15,000 наименований от ведущих
                    мировых производителей, обеспечивая полное покрытие
                    потребностей рынка и предоставляя многообразие выбора для
                    удовлетворения любых требований.
                  </p>
                </div>
                <div className="block">
                  <h5 className="block_title">
                    Непрерывная готовность к выполнению заказов
                  </h5>
                  <p className="block_text">
                    мы гарантируем оперативность обработки и выполнения заказов,
                    поддерживая высокий уровень сервиса.
                  </p>
                </div>
                <div className="block">
                  <h5 className="block_title">
                    Прямые договоренности с производителями
                  </h5>
                  <p className="block_text">
                    благодаря прямым контрактам с производителями и
                    дистрибьюторами, мы предлагаем выгодные цены на продукцию,
                    обеспечивая при этом высокие стандарты качества.
                  </p>
                </div>
                <div className="block">
                  <h5 className="block_title">Высокоэффективная логистика</h5>
                  <p className="block_text">
                    владея развитой логистической инфраструктурой, мы обещаем
                    быструю и надежную доставку по всем регионам, гарантируя
                    точность и своевременность поставок.
                  </p>
                </div>
                <div className="block">
                  <h5 className="block_title">Компетентная поддержка</h5>
                  <p className="block_text">
                    наша команда состоит из опытных специалистов, предлагающих
                    профессиональную поддержку и консультации на всех этапах
                    сотрудничества.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mission">
            <div className="block">
              <p className="text">
                Наша миссия — сделать медицинскую помощь более эффективной и
                доступной. Мы поддерживаем вас в стремлении к здоровью и
                благополучию.
              </p>
              <p className="text_sec">
                С уважением,
                <br />
                Команда Qlixmed
              </p>
              <Link
                href="https://wa.me/+77015412461?text=Здравствуйте, я пишу вам с qlixmed.kz"
                className="btn btn-accent"
              >
                Задать вопрос
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Main>
  );
}
