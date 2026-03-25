'use client'

import useSWR from 'swr';
import styles from './select-city.module.scss'
import { fetcher } from '@/helpers/fetcher';
import { useEffect, useState } from 'react';
import { useDebouncedCallback } from 'use-debounce'
import { useDeliveryStore } from '@/store/useDelivery';

export function SelectCity() {
    const { selectCity, selectedCity } = useDeliveryStore()
    const [query, setQuery] = useState(selectedCity ? `${selectedCity.name} ${selectedCity.region}` : '')
    const [list, setList] = useState([])

    const onChange = (e: string) => {
        fetch(`${process.env.NEXT_PUBLIC_API_URL}v1/delivery/cities?name=${query}`).then(res => res.json()).then(res => setList(res.data))
    }

    const debounce = useDebouncedCallback(onChange, 500);

    useEffect(() => {
        debounce(query)
    }, [debounce, query])



    return <div className={styles.container}>
        <input type="text" value={query} placeholder='Город' onChange={e => setQuery(e.target.value)} />
        {
            query.length && list.length > 0 ? <div className={styles.list}>
                {
                    list.map(
                        (el: any, index) =>
                            <div className={styles.item} key={index} onClick={() => {
                                selectCity({ code: el.code, name: el.name, region: el.region })
                                setQuery(`${el.name} ${el.region}`)
                            }}>
                                {el.name} {el.region}
                            </div>
                    )
                }
            </div> : null
        }
    </div>
}