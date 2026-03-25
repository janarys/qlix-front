import Link from 'next/link';
import styles from './table.module.scss';

export function Table({ data, thead, remove, temp }: any) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          {thead.map((el: string, index: number) => (
            <th key={`${el} - ${index}`}>{el}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {temp
          ? data.map((el: any) => {
              return (
                <tr key={el.id}>
                  <th>{el.category_name}</th>
                  <th>{el.id}</th>
                </tr>
              );
            })
          : data.map((el: any) => {
              return (
                <tr key={el.id}>
                  <th>{el.sku}</th>
                  <th>
                    <img
                      className={styles.img}
                      src={el.image ? el.image.path : ''}
                      alt=""
                    />
                  </th>
                  <th>
                    <Link href={`/seller-profile/products/edit?id=${el.id}`}>
                      {' '}
                      {el.product_name}
                    </Link>
                  </th>
                  <th>{el.created_at}</th>
                  <th>{el.price}</th>
                  <th>{el.status_label}</th>
                  <th>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        remove(el.id);
                      }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M2.5 5H4.16667H17.5"
                          stroke="#FD4B5F"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M15.8346 5.00033V16.667C15.8346 17.109 15.659 17.5329 15.3465 17.8455C15.0339 18.1581 14.61 18.3337 14.168 18.3337H5.83464C5.39261 18.3337 4.96868 18.1581 4.65612 17.8455C4.34356 17.5329 4.16797 17.109 4.16797 16.667V5.00033M6.66797 5.00033V3.33366C6.66797 2.89163 6.84356 2.46771 7.15612 2.15515C7.46869 1.84259 7.89261 1.66699 8.33464 1.66699H11.668C12.11 1.66699 12.5339 1.84259 12.8465 2.15515C13.159 2.46771 13.3346 2.89163 13.3346 3.33366V5.00033"
                          stroke="#FD4B5F"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M8.33203 9.16699V14.167"
                          stroke="#FD4B5F"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M11.668 9.16699V14.167"
                          stroke="#FD4B5F"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </th>
                </tr>
              );
            })}
      </tbody>
    </table>
  );
}
