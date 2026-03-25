'use client';
import { useRef, useState } from 'react';
import { Navigation } from 'swiper/modules';
import styles from './product-slider.module.scss';

import { SliderButton } from '@/components/ui/slider/slider-button/slider-button';

import { Swiper, SwiperSlide } from 'swiper/react';
import Image from 'next/image';
export function ProductSlider({ images }: any) {
  let imgs = images.length ? images : [{ path: '/img/placeholder.jpg' }];
  const [swiper, setSwiper]: any = useState(null);
  const goPrev = useRef(null);
  const goNext = useRef(null);
  return (
    <>
      <div className="static-images">
        {imgs.map((img: any, index: any) => (
          <div className="static-image" key={index}>
            <img
              onClick={() => swiper.slideTo(index)}
              className="img"
              key={index}
              src={img.path}
            />
          </div>
        ))}
      </div>
      <div className={styles.outer}>
        <div className={`${styles.nav} slider-nav`}>
          <SliderButton classNames={`${styles.prev} prev`} ref={goPrev} />
          <SliderButton classNames={`${styles.next} next`} ref={goNext} />
        </div>
        <Swiper
          className={styles.slider}
          modules={[Navigation]}
          grabCursor
          speed={500}
          loop={false}
          navigation={{
            prevEl: goPrev.current,
            nextEl: goNext.current,
          }}
          onSwiper={swiper => {
            setSwiper(swiper);
            if (swiper.params.navigation) {
              // @ts-ignore
              swiper.params.navigation.prevEl = goPrev.current;

              // @ts-ignore
              swiper.params.navigation.nextEl = goNext.current;

              swiper.navigation.destroy();
              swiper.navigation.init();
              swiper.navigation.update();
            }
          }}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 10,
              grid: {
                fill: 'row',
                rows: 1,
              },
            },

            1025: {
              slidesPerView: 1,
              spaceBetween: 10,
              grid: {
                fill: 'row',
                rows: 1,
              },
            },
          }}
        >
          {imgs.map((img: any, index: number) => (
            <SwiperSlide key={index} className={styles.swiperSlide}>
              <Image
                className="hero__block-bg hero__block-bg"
                priority
                src={img.path}
                sizes='100% 100%'
                fill
                alt="img"
                title="hero img"
                style={{ objectFit: 'cover' }} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
