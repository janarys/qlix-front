import { Icon } from "@/components/icons";
import Link from "next/link";
import styles from './logo.module.scss'

export function Logo() {
    return <Link href="https://qlixmed.kz" className={styles.root}>
        <Icon name="Logo" />
        <Icon name="Qlixmed" />
    </Link>
}