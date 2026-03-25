import { Icon } from "@/components/icons";
import styles from './product-delivery.module.scss'

export function ProductDelivery() {
    return (
        <div className={styles.root}>
            <Icon name='Info' />
            Информация о доставке
            <ul className={styles.info}>
                <li>Доставка по всему Казахстану с CDEK: быстро, надёжно и удобно.</li>
                <li>Прямое взаимодействие с поставщиками для уточнения всех деталей. </li>
                <li>Индивидуальный подход.</li>
                <li>Высокое качество обслуживания и быстрая обработка заказов.</li>
            </ul>
        </div>
    )
}