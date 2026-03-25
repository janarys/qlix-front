/* eslint-disable react/display-name */
import { forwardRef, InputHTMLAttributes } from 'react'
import styles from './input.module.scss'
export const Input = forwardRef((props: InputHTMLAttributes<HTMLInputElement>, ref) => {
    return <input className={styles.root} {...props} ref={ref as any} />
})