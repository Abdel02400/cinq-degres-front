import type { ReactElement } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import type { PaginationOptions } from 'swiper/types';
import ImageSkeleton from '@components/ImageSkeleton/ImageSkeleton';
import Button from '@components/Button/Button';
import Title from '@components/Title/Title';
import Article from '@components/Article/Article';
import { useScreenSize } from '@hooks/useScreenSize';

const articles = [
  {
    bannerSrc: 'article-banner.png',
    title: 'Le méta-prompting',
    text: '"Le·méta-prompt·:·le·nouvel·allié·des·Product·Managers·à·l\'ère·de·l\'IA·Un·nouveau..."',
  },
  {
    bannerSrc: 'article-banner.png',
    title: 'Le méta-prompting',
    text: '"Le·méta-prompt·:·le·nouvel·allié·des·Product·Managers·à·l\'ère·de·l\'IA·Un·nouveau..."',
  },
  {
    bannerSrc: 'article-banner.png',
    title: 'Le méta-prompting',
    text: '"Le·méta-prompt·:·le·nouvel·allié·des·Product·Managers·à·l\'ère·de·l\'IA·Un·nouveau..."',
  },
  {
    bannerSrc: 'article-banner.png',
    title: 'Le méta-prompting',
    text: '"Le·méta-prompt·:·le·nouvel·allié·des·Product·Managers·à·l\'ère·de·l\'IA·Un·nouveau..."',
  },
  {
    bannerSrc: 'article-banner.png',
    title: 'Le méta-prompting',
    text: '"Le·méta-prompt·:·le·nouvel·allié·des·Product·Managers·à·l\'ère·de·l\'IA·Un·nouveau..."',
  },
  {
    bannerSrc: 'article-banner.png',
    title: 'Le méta-prompting',
    text: '"Le·méta-prompt·:·le·nouvel·allié·des·Product·Managers·à·l\'ère·de·l\'IA·Un·nouveau..."',
  },
  {
    bannerSrc: 'article-banner.png',
    title: 'Le méta-prompting',
    text: '"Le·méta-prompt·:·le·nouvel·allié·des·Product·Managers·à·l\'ère·de·l\'IA·Un·nouveau..."',
  },
];

function HomeActuality(): ReactElement {
  const { isLargeSize, isMediumSize } = useScreenSize();

  const getArticleTemplate = (): ReactElement[] => {
    return articles.map(({ bannerSrc, title, text }, key) => {
      return (
        <SwiperSlide key={key}>
          <Article key={key} bannerSrc={bannerSrc} title={title} text={text} />
        </SwiperSlide>
      );
    });
  };

  const pagination = (): PaginationOptions | undefined => {
    return {
      clickable: true,
      renderBullet: function (_, className) {
        return `<span class=${className}></span>`;
      },
    };
  };

  return (
    <div className='home-actuality container'>
      {isLargeSize && (
        <div className='home-actuality__plant-high'>
          <ImageSkeleton
            imageSrc='illustration_plante-haute.png'
            imageAlt="Illustration d'une plante"
          />
        </div>
      )}
      <div className='home-actuality__content'>
        <Title text='Découvrez nos actualités' />
        <p className='home-actuality__context-text'>
          Articles d’expert, interviews, retours d’expérience ou encore récaps de nos évènements et
          projets internes passionnants.
        </p>
        <Button text='Voir toutes nos actualités' variant='primary'></Button>
      </div>
      <Swiper
        slidesPerView={isLargeSize ? 2.5 : isMediumSize ? 1.5 : 1}
        spaceBetween={80}
        pagination={pagination()}
        modules={[Pagination]}
        className='home-actuality__swiper-articles'
      >
        {getArticleTemplate()}
      </Swiper>
    </div>
  );
}

export default HomeActuality;
