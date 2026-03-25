import { getCookie } from 'cookies-next';

const token = getCookie('token')


export const fetcher = (url: string, tkn?: string) => {
  const token = getCookie('token')
  return fetch(url, {
    headers: {
      authorization: `Bearer ${tkn ? tkn : token}`,
    },
  }).then(res => res.json());
}

export const post = (url: string, data: any) =>
  fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
    method: 'POST',
    body: JSON.stringify(data),
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      authorization: `Bearer ${token}`,
    },
  })
    .then(res => res.json())
    .catch(err => err);
