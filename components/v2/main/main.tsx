import { ReactNode } from "react";
import styles from './main.module.scss'

export function Main({ children }: { children: ReactNode }) {
    return <main className={styles.root}>{children}</main>
}