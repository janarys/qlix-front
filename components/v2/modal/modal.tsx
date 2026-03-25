'use client'

import { ReactNode } from 'react'
import styles from './modal.module.scss'
import { Icon } from '@/components/icons'
import { Button } from '../button/button'

export function Modal({ children, close, title }: { children: ReactNode, close: () => void, title: string }) {
    return <div className={styles.container}>
        <div className={styles.content}>
            <div className={styles.header}>
                <h3>{title}</h3>
                <Button variant='ghost' onClick={close}>
                    <Icon name='Close' />
                </Button>
            </div>
            <div className={styles.body}>
                {children}
            </div>
        </div>
    </div>
}