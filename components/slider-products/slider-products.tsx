'use client'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Grid, Mousewheel, Navigation } from 'swiper/modules';

import 'swiper/css';
import { IProduct } from '@/types';
import { ProductCard } from '../product-card/product-card';

export function SliderProducts({ data }: { data: IProduct[] }) {
    return <Swiper
        spaceBetween={25}
        slidesPerView={4}
        modules={[Navigation, Mousewheel, Grid]}
        grabCursor={true}
        speed={500}
        loop={true}
        mousewheel={{
            forceToAxis: true,
        }}
        breakpoints={{
            320: {
                slidesPerView: 1,
                spaceBetween: 10,
            },
            480: {
                slidesPerView: 2,
                spaceBetween: 10,
            },
            700: {
                slidesPerView: 3,
                spaceBetween: 10,
            },
            1025: {
                slidesPerView: 4,
                spaceBetween: 15,
            },
        }}
    >
        {data.map((product) => <SwiperSlide key={product.id}><ProductCard product={product} /></SwiperSlide>)}
    </Swiper>
}