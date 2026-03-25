'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { EffectFade, Mousewheel, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { SliderButton } from '@/components/ui/slider/slider-button/slider-button';
import './hero.scss';

import heroLowSliderImg from '@/public/img/prod-banner1.png';
import heroLowSliderImg0 from '@/public/img/mindray.png';
import heroLowSliderImg4 from '@/public/img/prod-banner4.png';
import heroLowBlockImg1 from '@/public/img/prod-banner2.png';
import heroLowBlockImg2 from '@/public/img/prod-banner3.png';
import Image from 'next/image';

export function HeroSection() {
  const [slides] = useState([
    {
      id: 4,
      title: '',
      img: heroLowSliderImg4.src,
      text: '',
      link: '/omega',
    },
    {
      id: 0,
      title: '',
      img: heroLowSliderImg0.src,
      text: '',
      link: '/mindray?utm_source=glavnaya&utm_medium=cpc&utm_campaign=mindray',
    },
    {
      id: 1,
      title: '',
      img: heroLowSliderImg.src,
      text: '',
      link: '/product/krovat-funkcionalnaia-dixion-intencive-care-bed-9815',
    },
    {
      id: 2,
      title: '',
      img: heroLowBlockImg1.src,
      text: '',
      link: '/product/fetalnyi-monitor-overtone-6900-9814',
    },
    {
      id: 3,
      title: '',
      img: heroLowBlockImg2.src,
      text: '',
      link: '/product/inkubator-dlia-novorozdennyx-dixion-babyguard-9816',
    },
  ]);

  const goPrev = useRef(null);
  const goNext = useRef(null);

  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__top">
          <div className="hero__slider-outer">
            <Swiper
              className="hero__slider"
              modules={[Navigation, Pagination, Mousewheel, EffectFade]}
              grabCursor={true}
              speed={500}
              loop={true}
              pagination={{
                clickable: true,
              }}
              navigation={{
                prevEl: goPrev.current,
                nextEl: goNext.current,
              }}
              mousewheel={{
                forceToAxis: true,
              }}
              onSwiper={swiper => {
                swiper.params.navigation.prevEl = goPrev.current;
                swiper.params.navigation.nextEl = goNext.current;

                swiper.navigation.destroy();
                swiper.navigation.init();
                swiper.navigation.update();
              }}
              effect="fade"
            >
              {slides.map(slide => (
                <SwiperSlide
                  className="hero__slider-slide slider-slide swiper-slide"
                  key={slide.id}
                >
                  <Link
                    className="hero__block hero__slider-content slider-content"
                    href={slide.link}
                  >
                    <Image
                      className="hero__block-bg hero__block-bg"
                      priority
                      src={slide.img}
                      width="1300"
                      height="160"
                      alt="img"
                      title="hero img"
                      style={{ objectFit: 'cover' }}
                    />
                    <div className="hero__block-info">
                      <p className="hero__block-suptitle">{slide.title}</p>
                      <h3 className="hero__block-title">{slide.text}</h3>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
              <SliderButton
                classNames="hero__slider-nav-btn prev"
                ref={goPrev}
              />
              <SliderButton
                classNames="hero__slider-nav-btn next"
                ref={goNext}
              />
            </Swiper>
          </div>
          <div className="hero__video-outer">
            <h2>Не смогли найти нужный товар?</h2>
            <p>Наш менеджер поможет найти всё что угодно</p>
            <a href="tel:+7 701 541 24 61">
              <div>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.001 2C17.524 2 22.001 6.477 22.001 12C22.001 17.523 17.524 22 12.001 22C10.2338 22.0029 8.49765 21.5352 6.97099 20.645L2.00499 22L3.35699 17.032C2.46608 15.5049 1.99804 13.768 2.00099 12C2.00099 6.477 6.47799 2 12.001 2ZM8.59299 7.3L8.39299 7.308C8.26351 7.31589 8.13697 7.3499 8.02099 7.408C7.91251 7.46943 7.81349 7.54622 7.72699 7.636C7.60699 7.749 7.53899 7.847 7.46599 7.942C7.09611 8.4229 6.89696 9.01331 6.89999 9.62C6.90199 10.11 7.02999 10.587 7.22999 11.033C7.63899 11.935 8.31199 12.89 9.19999 13.775C9.41399 13.988 9.62399 14.202 9.84999 14.401C10.9534 15.3725 12.2682 16.073 13.69 16.447L14.258 16.534C14.443 16.544 14.628 16.53 14.814 16.521C15.1052 16.506 15.3896 16.4271 15.647 16.29C15.7779 16.2225 15.9057 16.1491 16.03 16.07C16.03 16.07 16.073 16.042 16.155 15.98C16.29 15.88 16.373 15.809 16.485 15.692C16.568 15.606 16.64 15.505 16.695 15.39C16.773 15.227 16.851 14.916 16.883 14.657C16.907 14.459 16.9 14.351 16.897 14.284C16.893 14.177 16.804 14.066 16.707 14.019L16.125 13.758C16.125 13.758 15.255 13.379 14.723 13.137C14.6673 13.1127 14.6077 13.0988 14.547 13.096C14.4786 13.089 14.4094 13.0967 14.3442 13.1186C14.279 13.1405 14.2193 13.1761 14.169 13.223C14.164 13.221 14.097 13.278 13.374 14.154C13.3325 14.2098 13.2753 14.2519 13.2098 14.2751C13.1443 14.2982 13.0733 14.3013 13.006 14.284C12.9408 14.2665 12.877 14.2445 12.815 14.218C12.691 14.166 12.648 14.146 12.563 14.11C11.9891 13.8595 11.4577 13.5211 10.988 13.107C10.862 12.997 10.745 12.877 10.625 12.761C10.2316 12.3842 9.88871 11.958 9.60499 11.493L9.54599 11.398C9.50361 11.3342 9.46935 11.2653 9.44399 11.193C9.40599 11.046 9.50499 10.928 9.50499 10.928C9.50499 10.928 9.74799 10.662 9.86099 10.518C9.97099 10.378 10.064 10.242 10.124 10.145C10.242 9.955 10.279 9.76 10.217 9.609C9.93699 8.925 9.64699 8.244 9.34899 7.568C9.28999 7.434 9.11499 7.338 8.95599 7.319C8.90199 7.313 8.84799 7.307 8.79399 7.303C8.6597 7.29633 8.52513 7.29766 8.39099 7.307L8.59299 7.3Z"
                    fill="white"
                  />
                </svg>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20 10.999H22C22 5.869 18.127 2 12.99 2V4C17.052 4 20 6.943 20 10.999Z"
                    fill="white"
                  />
                  <path
                    d="M13 8.00024C15.103 8.00024 16 8.89724 16 11.0002H18C18 7.77524 16.225 6.00024 13 6.00024V8.00024ZM16.422 13.4432C16.2299 13.2686 15.9774 13.1754 15.7178 13.1835C15.4583 13.1915 15.212 13.3001 15.031 13.4862L12.638 15.9472C12.062 15.8372 10.904 15.4762 9.71201 14.2872C8.52001 13.0942 8.15901 11.9332 8.05201 11.3612L10.511 8.96724C10.6974 8.78637 10.8061 8.54006 10.8142 8.28045C10.8222 8.02083 10.7289 7.76828 10.554 7.57624L6.85901 3.51324C6.68405 3.3206 6.44089 3.20374 6.18116 3.1875C5.92143 3.17125 5.66561 3.2569 5.46801 3.42624L3.29801 5.28724C3.12512 5.46075 3.02193 5.69169 3.00801 5.93624C2.99301 6.18624 2.70701 12.1082 7.29901 16.7022C11.305 20.7072 16.323 21.0002 17.705 21.0002C17.907 21.0002 18.031 20.9942 18.064 20.9922C18.3085 20.9786 18.5393 20.8749 18.712 20.7012L20.572 18.5302C20.7415 18.3328 20.8273 18.077 20.8112 17.8173C20.7952 17.5576 20.6785 17.3143 20.486 17.1392L16.422 13.4432Z"
                    fill="white"
                  />
                </svg>
              </div>
              <span>+7 701 541 24 61</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
