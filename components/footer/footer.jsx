import styles from './footer.module.scss';
import { Logo } from '../ui/logo/logo';
import { Icon } from '../icons';
import Link from 'next/link';
import { menu_contacts, menu_pages } from '@/helpers/constants';

export function Footer() {
  return (
    <footer className={styles.root}>
      <div className={`section container ${styles.container}`}>
        <div className={styles.top_block}>
          <div className={styles.logo_section}>
            <Logo classNames={styles.logo} />
            <p>2024 All rights reserved.</p>
          </div>
          <div className={styles.phone}>
            <Link href="tel:+77015412461">+7 (701) 541-24-61</Link>
            <p className="footer__tel-text">Обратный звонок</p>
          </div>
          <ul className={styles.socials}>
            <li>
              <Link
                href="https://wa.me/+77015412461?text=Здравствуйте, я пишу вам с qlixmed.kz"
                target="_blank"
              >
                <Icon name="Whatsap" />
              </Link>
            </li>
            <li>
              <Link
                href="https://t.me/+77015412461?text=Здравствуйте, я пишу вам с qlixmed.kz"
                target="_blank"
              >
                <Icon name="Telegram" />
              </Link>
            </li>
          </ul>
        </div>
        <div className={styles.bottom_block}>
          <div className={styles.socials_block}>
            <div>
              <h4>Социальные сети</h4>
              <ul className={styles.socials}>
                <li>
                  <Link
                    href="https://wa.me/+77015412461?text=Здравствуйте, я пишу вам с qlixmed.kz"
                    target="_blank"
                  >
                    <Icon name="Whatsap" />
                  </Link>
                </li>
                <li>
                  <Link href="https://t.me/qlixmed" target="_blank">
                    <Icon name="Telegram" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://www.instagram.com/qlixmed_kz/?igsh=MXA5YjVweDA5YmxkYQ%3D%3D"
                    target="_blank"
                  >
                    <Icon name="Instagram" className={styles.ins} />
                  </Link>
                </li>
              </ul>
            </div>
            <div className={styles.rules}>
              <Link href="/docs/Пользовательское соглашение.pdf" target='_blank'>Пользовательское соглашение</Link>
              <Link href="/docs/Согласие на сбор и обработку персональных данных.pdf" target='_blank'>Политика конфиденциальности</Link>
            </div>
          </div>
          <div className={styles.menu_block}>
            <h4>Компания</h4>
            <ul>
              {menu_pages.map(({ label, href }, index) => (
                <li key={`${label} + ${index}`}>
                  {' '}
                  <Link href={{ pathname: href }}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.info_block}>
            <p>
              <b>Компания:</b> Товарищество с ограниченной ответственностью
              &quot;BRSYS development&quot;
            </p>
            <p>
              <b>Адрес:</b> 070001, КАЗАХСТАН, ВОСТОЧНО-КАЗАХСТАНСКАЯ обл.,
              УСТЬ-КАМЕНОГОРСК г.а., УСТЬ-КАМЕНОГОРСК г., ПРОСПЕКТ АУЭЗОВА ул.,
              д. 14/1,
            </p>
            <p>
              <b>БИН/ИИН</b> 240240009346 Кбе 17 <br />
              <b>Счет</b> KZ58998LTB0001716285 <br />
              <b>Банк</b> АО «Jusan Bank» <br />
              <b>БИК</b> TSESKZKA <br />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
