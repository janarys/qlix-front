'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
export function Slider({ data, component }: { data: any, component: any }) {
    const Component = component
    return <Swiper
        spaceBetween={50}
        slidesPerView={3}
        onSlideChange={() => console.log('slide change')}
        onSwiper={(swiper) => console.log(swiper)}
    >
        {data.map((el: any) => <SwiperSlide key={el.id}>
            <Component product={el} />
        </SwiperSlide>)}
    </Swiper>
}