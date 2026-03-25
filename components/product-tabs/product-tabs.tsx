'use client';

import { fetcher, post } from '@/helpers/fetcher';
import { Tabs, Tab, TabList, TabPanel } from 'react-tabs';
import useSWR from 'swr';
import styles from './product-tabs.module.scss';
import { useState } from 'react';
import { Rating } from '../rating/rating';

export function ProductTabs({ description, id }: any) {
  const { data } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/review/${id}`,
    fetcher,
  );
  const [text, setText] = useState('');
  const [selected, setSelected] = useState(null);
  const submit = async (e: any) => {
    e.preventDefault();
    const res = await post(`v1/review`, {
      product_id: id,
      review: text,
      rating: selected,
    });
    if (res.message === 'success') {
      setText('');
      setSelected(null);
    }
  };
  return (
    <Tabs>
      <TabList>
        <Tab>Характеристики и описание</Tab>
        <Tab>Отзывы</Tab>
      </TabList>
      <TabPanel>
        <div
          className="danger-html"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </TabPanel>
      <TabPanel>
        {data?.data &&
          data.data.map((el: any, index: number) => (
            <div key={index} className={styles.commentContainer}>
              <div className={styles.commentControls}>
                <div>
                  <Rating selected={el.rating} noSum />
                </div>
                <div>
                  <span>{el.customer.name}</span>
                </div>
              </div>
              <div>{el.review}</div>
            </div>
          ))}
        <form onSubmit={submit} className={styles.form}>
          <Rating post selected={selected} setSelected={setSelected} />
          <textarea
            value={text}
            onChange={(e: any) => setText(e.target.value)}
          />
          <button type="submit">Оставить отзыв</button>
        </form>
      </TabPanel>
    </Tabs>
  );
}
