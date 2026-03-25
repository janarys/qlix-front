'use client'
import { Icon } from "@/components/icons"
import { useEffect, useRef, useState } from "react"
import { useDebouncedCallback } from 'use-debounce'
import { Input } from "../input/input"
import { SearchResult } from "../search-result/search-result"
import styles from './search.module.scss'
import { ISearchProduct } from "@/types"

export function Search() {
    const [value, setValue] = useState('')
    const [data, setData] = useState<ISearchProduct[] | []>([])

    const ref = useRef<HTMLDivElement | null>(null)

    const handleClickOutside = (event: MouseEvent) => {
        if (ref.current && !ref.current.contains(event.target as Node)) {
            setValue('')
        }
    };

    useEffect(() => {
        document.addEventListener("click", handleClickOutside);
        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const onChange = (e: string) => {
        fetch(`${process.env.NEXT_PUBLIC_API_URL}v1/product/search?name=${value}`).then(res => res.json()).then(res => setData(res))
    }

    const debounce = useDebouncedCallback(onChange, 500);

    useEffect(() => {
        debounce(value)
    }, [debounce, value])



    return (
        <div ref={ref} className={styles.root}>
            <div className={styles.icon}>
                <Icon name="Search" />
            </div>
            <Input type="search" value={value} onChange={(e) => setValue(e.target.value)} style={{ paddingLeft: "38px", backgroundColor: "#EFEFEF", border: 'none' }} placeholder="Искать на Qlixmed.kz" />
            {value.length > 2 && <SearchResult close={() => setValue('')} data={data} />}
        </div>
    )
}