import { ReactNode } from 'react'
import styles from './form-error-message.module.scss'
export function FormErrorMessage({ children }: { children: ReactNode }) {
    return <span className={styles.root}>{children}</span>
}