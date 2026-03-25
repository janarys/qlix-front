export interface ICategory {
  id: number;
  category_name: string;
  description: null | string;
  slug: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  image_path: null | string;
  image_alt: null | string;
  image_title: null | string;
  product_count: number;
}
export interface IProduct {
  id: number,
  product_name: string,
  slug: string,
  seo_title: string,
  seo_description: string,
  seo_keywords: string,
  description: null | string,
  price: number,
  sku: null | number,
  status: number,
  status_label: string,
  review_count: number,
  views: number,
  rating: number,
  image: {
    id: number,
    path: string,
    uuid: null,
    is_main: number
  } | null,
  created_at: string
}

interface ILinks {
  url: null | string,
  label: string,
  active: boolean
}

export interface IMeta {
  current_page: number,
  from: number,
  last_page: number,
  links: ILinks[],
  path: string,
  per_page: number,
  to: number,
  total: number
}
export interface ISearchProduct {
  id: number,
  image: null | {
    id: number,
    is_main: number,
    path: string,
    uuid: null
  },
  product_name: string,
  seo_description: string
  seo_keywords: string,
  seo_title: string,
  sku: null,
  slug: string,
  status: number,
  status_label: string
}