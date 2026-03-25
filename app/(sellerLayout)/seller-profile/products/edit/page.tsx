'use client';
import { Button } from '@/components/ui/button/button';
import { Select } from '@/components/ui/select/select';
import { fetcher, post } from '@/helpers/fetcher';
import {
  ContentState,
  EditorState
} from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import dynamic from 'next/dynamic';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { EditorProps } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import useSWR from 'swr';
import styles from './page.module.scss';
import { Spinner } from '@/components/spinner/spinner';
import Image from 'next/image';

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

export default function EditProductPage() {
  const { get } = useSearchParams();
  const id = get('id');
  const categories = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/seller/product/categories`,
    fetcher,
  );
  const statuses = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/seller/product/statuses`,
    fetcher,
  );
  const { data, isLoading } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/seller/product/${id}`,
    fetcher,
  );
  const { push } = useRouter();
  let htmlToDraft = null;
  if (typeof window === 'object') {
    htmlToDraft = require('html-to-draftjs').default;
  }

  const {
    register,
    handleSubmit,
    reset,
    watch,
    control,
    formState: { errors },
  } = useForm<Inputs>({
    defaultValues: data,
  });

  const inputRef: any = useRef(null);

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);

  if (categories.isLoading || statuses.isLoading || isLoading) {
    return <Spinner />
  }

  if (!categories.data || !statuses.data || !window) {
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
    const res = await post(`v1/seller/product/${id}`, {
      ...data,
      price: Number(data.price),
    });
    if (res.id) {
      push('/seller-profile/products');
    }
  };

  const { ref, ...rest } = register('images');
  const images = watch('images') as any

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
              <div className={styles.images}>
                {
                  images.map((el: any) => <div key={el.id} className={styles.image}>
                    <Image src={el.path} alt={''} fill />
                  </div>)
                }
              </div>
              <input
                type="file"
                multiple
                hidden
                {...rest}
                ref={e => {
                  inputRef.current = e;
                  ref(e);
                }}
              />
            </div>
            <div className={styles.bottom}>
              <Button classNames={styles.button}>Сохранить изменения</Button>
              <Button>Отмена</Button>
            </div>
          </div>
          <div className={styles.rightSection}>
            <h3>Информация о товаре</h3>
            <div className={styles.formContainer}>
              <input
                type="text"
                className="input"
                placeholder="Наименование товара"
                {...register('product_name')}
              />
              <div className={styles.row}>
                <Select
                  options={categoriesOptions}
                  {...register('category_id')}
                />
                <input
                  type="text"
                  className="input"
                  placeholder="Цена товара"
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
                    defaultEditorState={EditorState.createWithContent(
                      ContentState.createFromBlockArray(
                        htmlToDraft(`<p>${field.value ? field.value : ''}</p>`)
                          .contentBlocks,
                      ),
                    )}
                    onChange={e => field.onChange(draftToHtml(e))}
                  />
                )}
              />
            </div>
            <div className={styles.bottom}>
              <Button classNames={styles.button}>Добавить товар</Button>
              <Button>Отмена</Button>
            </div>
          </div>
        </div>
      </form>
    </main >
  );
}
