import { fetcher } from '@/helpers/fetcher';
import { useEffect, useState } from 'react';
import useSWR from 'swr';
import { SearchModal } from './search-modal';
import { Icon } from '../icons';
import styles from './search-modal.module.scss';
export function Search({
  classNames,
  labelCl,
  icoCl,
  inputCl,
  placeholder = 'Искать на Qlixmed.kz',
}: any) {
  const [value, setValue] = useState('');
  const [isClosed, setClosed] = useState(false);
  const { data } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/product/search?name=${value}`,
    fetcher,
  );

  useEffect(() => {
    if (isClosed) {
      setValue('');
    }
    return () => {
      setValue('');
      setClosed(false);
    };
  }, [isClosed]);

  return (
    <div className={`${classNames} search-outer`}>
      <label className={`${labelCl} search`}>
        <svg
          className={`${icoCl} ico-18 search-ico stroke`}
          width="17"
          height="17"
          viewBox="0 0 17 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g id="search">
            <path
              id="Vector"
              d="M7.79167 13.4583C10.9213 13.4583 13.4583 10.9213 13.4583 7.79167C13.4583 4.66205 10.9213 2.125 7.79167 2.125C4.66205 2.125 2.125 4.66205 2.125 7.79167C2.125 10.9213 4.66205 13.4583 7.79167 13.4583Z"
              strokeWidth="1.41667"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              id="Vector_2"
              d="M14.8752 14.8752L11.7939 11.7939"
              strokeWidth="1.41667"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
        <input
          className={`${inputCl} search-field`}
          placeholder={placeholder}
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
        />
        <Icon
          className={styles.close}
          name="Close"
          onClick={() => {
            setValue('');
            setClosed(true);
          }}
        />
      </label>
      {!isClosed && value.length > 0 && data && (
        <SearchModal setClosed={setClosed} data={data} />
      )}
    </div>
  );
}
