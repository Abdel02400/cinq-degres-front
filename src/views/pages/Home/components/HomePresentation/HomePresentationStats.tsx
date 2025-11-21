import type { ReactElement } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import type { PaginationOptions } from 'swiper/types';
import CounterAnimation from '@components/CounterAnimation/CounterAnimation';
import Title from '@components/Title/Title';
import { useScreenSize } from '@hooks/useScreenSize';

function HomePresentationStats(): ReactElement {
  const { isMediumSize } = useScreenSize();

  const pagination = (): PaginationOptions | undefined => {
    return {
      clickable: true,
      renderBullet: function (_, className) {
        return `<span class=${className}></span>`;
      },
    };
  };

  return (
    <div className='home-presentation-stats container'>
      <div className='home-presentation-stats__content'>
        <Title text='5 Degrés en quelques chiffres' elementsNumberForAnimation={2} />
        {!isMediumSize ? (
          <Swiper
            slidesPerView={1}
            spaceBetween={80}
            pagination={pagination()}
            modules={[Pagination]}
            className='home-presentation-stats__swiper-items'
          >
            <SwiperSlide>
              <div className='home-presentation-stats__item'>
                <p className='home-presentation-stats__item-number'>
                  <CounterAnimation target={130} />
                </p>
                <p className='home-presentation-stats__item-content'>collaborateurs investis</p>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className='home-presentation-stats__item'>
                <p className='home-presentation-stats__item-number'>
                  <CounterAnimation target={3} />
                </p>
                <p className='home-presentation-stats__item-content'>agences locales</p>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className='home-presentation-stats__item'>
                <p className='home-presentation-stats__item-number'>
                  <CounterAnimation target={13} />
                  M&euro;
                </p>
                <p className='home-presentation-stats__item-content'>de CA en 2024</p>
              </div>
            </SwiperSlide>
          </Swiper>
        ) : (
          <div className='home-presentation-stats__items'>
            <div className='home-presentation-stats__item'>
              <p className='home-presentation-stats__item-number'>
                <CounterAnimation target={130} />
              </p>
              <p className='home-presentation-stats__item-content'>collaborateurs investis</p>
            </div>
            <div className='home-presentation-stats__item'>
              <p className='home-presentation-stats__item-number'>
                <CounterAnimation target={3} />
              </p>
              <p className='home-presentation-stats__item-content'>agences locales</p>
            </div>
            <div className='home-presentation-stats__item'>
              <p className='home-presentation-stats__item-number'>
                <CounterAnimation target={13} />
                M&euro;
              </p>
              <p className='home-presentation-stats__item-content'>de CA en 2024</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePresentationStats;
