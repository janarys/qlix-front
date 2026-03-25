import { ReactNode } from 'react'
import styles from './login-card.module.scss'
import { Logo } from '../ui/logo/logo'
export function LoginCard({ children }: { children: ReactNode }) {
    return <div className={styles.root}>
        <div className={styles.center}><Logo /></div>
        {children}
    </div>
}