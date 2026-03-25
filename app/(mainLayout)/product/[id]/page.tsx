import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';
import { BuyButton } from '@/components/buy';
import { ProductSlider } from '@/components/product-slider/product-slider';
import { Rating } from '@/components/rating/rating';
import { server_fetcher } from '@/helpers/server-fetcher';
import Link from 'next/link';
import './page.scss';

import { BuyNow } from '@/components/buy-now/buy-now';
import { Modal } from '@/components/modal/modal';
import { ProductTabs } from '@/components/product-tabs/product-tabs';
import { SliderProducts } from '@/components/slider-products/slider-products';
import type { Metadata } from 'next';
import { Main } from '@/components/v2/main/main';
import { Container } from '@/components/v2/container/container';
import { notFound } from 'next/navigation';
import { BuyNowButton } from '@/components/v2/buy-now-button/buy-now-button';
import { Icon } from '@/components/icons';
import { ProductDelivery } from '@/components/v2/product-delivery/product-delivery';

type Props = {
  params: { id: string; show: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // read route params
  const { id } = params;

  if (id.split('-').length === 1) {
    return notFound()
  }

  const clearId = id.split('-')[id.split('-').length - 1];

  // fetch data
  const product = await server_fetcher(
    `${process.env.NEXT_PUBLIC_API_URL}v1/product/detailed/${clearId}`,
  );

  return {
    title: product.seo_title,
    keywords: product.seo_keywords,
    description: product.seo_description,
  };
}

export default async function ProductPage({
  params: { id },
  searchParams: { show },
}: {
  params: { id: string };
  searchParams: { show: string };
}) {
  const clearId = id.split('-')[id.split('-').length - 1];
  const product = await server_fetcher(
    `${process.env.NEXT_PUBLIC_API_URL}v1/product/detailed/${clearId}`,
  );
  const similarProducts = await server_fetcher(
    `${process.env.NEXT_PUBLIC_API_URL}v1/product/similar/${clearId}?perPage=14&page=1`,
  );

  const jsonLd = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.seo_title,
    image: product.images.length
      ? product.images[0].path
      : 'qlixmed.kz/img/placeholder.jpg',
    description: product.seo_description,
    brand: {
      '@type': 'Thing',
      name: 'Маркетплейс медицинских товаров и оборудования Qlixmed',
    },
    review: {
      '@type': 'Review',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: product.rating,
        bestRating: '5',
      },
    },
    offers: {
      '@type': 'Offer',
      url: `https://qlixmed.kz/product/${product.id}`,
      priceCurrency: 'KZT',
      price: product.price,
      itemCondition: 'https://schema.org/UsedCondition',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: product.sellers[0].name,
      },
    },
  };


  return (
    <Main>
      <Container>
        <Breadcrumbs
          custom={[
            ...[{ title: 'Каталог', slug: 'catalog' }],
            ...product.breadcrumbs,
          ]}
        />
        <div className="top">
          <div className="images-block">
            <ProductSlider images={product.images} />
          </div>

          <div className="info-block">
            <span className="sku">Код товара: {product.sku}</span>
            <h1 className="product-name">{product.product_name}</h1>
            <Rating rateCount={product.rating} />
            <a href="#description" className="go-to-description">
              Перейти к описанию
            </a>
            <Link
              className="seller"
              href={`/seller/${product.sellers ? product.sellers[0]?.id : ''}`}
            >
              <img src="/img/default-avatar.png" alt="" />
              <span>{product.sellers ? product.sellers[0]?.name : ''}</span>
            </Link>
            <p className="product-price" suppressHydrationWarning>
              {product.price ? product.price.toLocaleString('fr-FR') + ' тг' : 'Цена по запросу'}
            </p>
            <div className="controls">
              <BuyButton product={product}>
                <svg
                  className="ico-20 stroke"
                  xmlns="http://www.w3.org/2000/svg"
                  width="23"
                  height="23"
                  viewBox="0 0 23 23"
                  fill="none"
                >
                  <g clipPath="url(#clip0_895_5048)">
                    <path
                      d="M8.4375 20.625C8.95527 20.625 9.375 20.2053 9.375 19.6875C9.375 19.1697 8.95527 18.75 8.4375 18.75C7.91973 18.75 7.5 19.1697 7.5 19.6875C7.5 20.2053 7.91973 20.625 8.4375 20.625Z"
                      stroke="currentColor"
                      strokeWidth="1.40625"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M18.75 20.625C19.2678 20.625 19.6875 20.2053 19.6875 19.6875C19.6875 19.1697 19.2678 18.75 18.75 18.75C18.2322 18.75 17.8125 19.1697 17.8125 19.6875C17.8125 20.2053 18.2322 20.625 18.75 20.625Z"
                      stroke="currentColor"
                      strokeWidth="1.40625"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M0.9375 0.9375H4.6875L7.2 13.4906C7.28573 13.9222 7.52054 14.31 7.86332 14.5859C8.20611 14.8618 8.63503 15.0084 9.075 15H18.1875C18.6275 15.0084 19.0564 14.8618 19.3992 14.5859C19.742 14.31 19.9768 13.9222 20.0625 13.4906L21.5625 5.625H5.625"
                      stroke="currentColor"
                      strokeWidth="1.40625"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_895_5048">
                      <rect width="22.5" height="22.5" fill="currentColor" />
                    </clipPath>
                  </defs>
                </svg>
                <span>В корзину</span>
              </BuyButton>
              <BuyNowButton href={`/product/${product.slug}-${product.id}`} className={'buy-now'} price={product.price} />
            </div>
            <ProductDelivery />
          </div>
        </div>
        <a id="description">
          <ProductTabs description={product.full_description} id={product.id} />
        </a>
        <SliderProducts data={similarProducts.data} />
        {show && (
          <Modal title={'Вы оформляете:'}>
            <BuyNow product={product} />
          </Modal>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Container>
    </Main>
  );
}
