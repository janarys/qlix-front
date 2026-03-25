import { ButtonHTMLAttributes, ReactNode } from "react";
import styles from './button.module.scss'

interface IButton extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode,
    variant?: 'default' | 'outlined' | 'ghost'
}

export function Button(props: IButton) {
    const { children, variant = 'default' } = props
    return <button
        className={`${styles.root} ${styles[variant]}`} {...props}>{children}</button>
}