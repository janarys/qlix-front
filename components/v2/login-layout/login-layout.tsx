import { ReactNode } from 'react'
import styles from './login-layout.module.scss'
export function LoginLayout({ children }: { children: ReactNode }) {
    return <div className={styles.root}>{children}</div>
}