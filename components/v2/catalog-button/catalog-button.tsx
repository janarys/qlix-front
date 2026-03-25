'use client'

import { Icon } from "@/components/icons"
import { useState } from "react"
import { CatalogMenu } from "../catalog-menu/catalog-menu"
import styles from './catalog-button.module.scss'

export const CatalogButton = () => {
    const [isOpen, setOpen] = useState(false)
    return <button onClick={() => setOpen((old) => !old)} className={styles.root}>
        <Icon name={isOpen ? "Close" : "Catalog"} className={styles.icon} />
        <span className={styles.text}>Каталог</span>
        {isOpen && <CatalogMenu close={() => setOpen(false)} />}
    </button>
}