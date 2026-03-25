'use client';
import { Button } from '@/components/ui/button/button';
import { Select } from '@/components/ui/select/select';
import { fetcher, post } from '@/helpers/fetcher';
import draftToHtml from 'draftjs-to-html';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { EditorProps } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import useSWR from 'swr';
import styles from './page.module.scss';
import { getCookie } from 'cookies-next';

const Editor = dynamic<EditorProps>(
  () => import('react-draft-wysiwyg').then(mod => mod.Editor),
  { ssr: false },
);

type Inputs = {
  product_name: string;
  category_id: string;
  price: string;
  status: string;
  full_description: string;
  params: { param_name: string; param_value: string }[];
  images: string;
};

export default function AddProductPage() {
  const categories = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/seller/product/categories`,
    fetcher,
  );
  const statuses = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/seller/product/statuses`,
    fetcher,
  );
  const [images, setImages] = useState('');
  const [uuid, setUuid]: any = useState([]);
  const { push, back } = useRouter();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<Inputs>({
    defaultValues: {
      params: [
        { param_name: '', param_value: '' },
        { param_name: '', param_value: '' },
      ],
    },
  });

  const inputRef: any = useRef(null);

  if (!categories.data || !statuses.data) {
    return null;
  }

  const categoriesOptions = categories.data.map((el: any) => ({
    label: el.category_name as string,
    value: el.id,
  }));

  let statusesOptions = [];

  for (const [key, value] of Object.entries(statuses.data)) {
    statusesOptions.push({ label: value as string, value: key });
  }

  const onSubmit: SubmitHandler<Inputs> = async data => {
    const res = await post('v1/seller/product', {
      ...data,
      price: Number(data.price),
      images: uuid.map((el: any) => el.uuid),
    });
    if (res.id) {
      push('/seller-profile/products');
    }
  };

  const token = getCookie('token');

  const handleImages = (e: any) => {
    const data = new FormData();
    const array = Array.from({ length: e.target.files.length }, (_, i) => i);

    array.map(el => {
      data.append('image', e.target.files[el], e.target.files[el].name);
      fetch(`${process.env.NEXT_PUBLIC_API_URL}v1/seller/product/uploadImage`, {
        method: 'POST',
        body: data,
        headers: {
          authorization: `Bearer ${token}`,
        },
      })
        .then(res => res.json())
        .then(res => {
          setUuid((old: any) => [...old, res]);
        });
    });
  };

  return (
    <main className={`section ${styles.main_container}`}>
      <form className={styles.container} onSubmit={handleSubmit(onSubmit)}>
        <h1>Добавление товара</h1>
        <div className={styles.content}>
          <div className={styles.leftSection}>
            <h3>Медиа</h3>
            <div className={styles.tip}>
              Загружаемый файл может быть в формате .xml, .xls, .pdf, .jpeg или
              .png Фон: белый. Запрещены: логотипы, водяные знаки, цены, надписи
            </div>
            <div className={styles.uploadContainer}>
              <div className={styles.upload}>
                <span>Загрузите файл</span>
                <button
                  className="button"
                  onClick={e => {
                    e.preventDefault();
                    inputRef?.current.click();
                  }}
                >
                  Загрузить
                </button>
              </div>
              <input
                type="file"
                multiple
                hidden
                ref={inputRef}
                value={images}
                onChange={handleImages}
              />
            </div>
            <div className={styles.preview}>
              {uuid?.map((img: any, index: any) => (
                <img key={index} src={img.path} />
              ))}
            </div>
            <div className={styles.bottom}>
              <Button classNames={styles.button}>Добавить товар</Button>
              <Button onClick={back}>Отмена</Button>
            </div>
          </div>
          <div className={styles.rightSection}>
            <h3>Информация о товаре</h3>
            <div className={styles.formContainer}>
              <input
                type="text"
                className="input"
                placeholder="Наименование товара*"
                {...register('product_name', { required: true })}
              />
              {errors.product_name && (
                <span className={styles.error}>Обязательное поле</span>
              )}
              <div className={styles.row}>
                <Select
                  options={categoriesOptions}
                  {...register('category_id')}
                />
                <input
                  type="text"
                  className="input"
                  placeholder="Цена товара (только цифры)"
                  {...register('price')}
                />
              </div>
              <Select options={statusesOptions} {...register('status')} />
              <Controller
                name="full_description"
                control={control}
                render={({ field }) => (
                  <Editor
                    toolbar={{
                      options: [
                        'inline',
                        'blockType',
                        'fontSize',
                        'fontFamily',
                        'list',
                        'textAlign',
                        'colorPicker',
                        'link',
                        'emoji',
                        'remove',
                        'history',
                      ],
                    }}
                    toolbarClassName="toolbarClassName"
                    wrapperClassName={`wrapperClassName ${styles.editor}`}
                    editorRef={field.ref}
                    editorClassName={`editorClassName ${styles.area}`}
                    onChange={e => field.onChange(draftToHtml(e))}
                  />
                )}
              />
            </div>
          </div>
        </div>
      </form>
    </main>
  );
}
