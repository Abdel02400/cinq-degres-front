import type { ReactElement } from 'react';
import ImageSkeleton from '@components/ImageSkeleton/ImageSkeleton';
import Button from '@components/Button/Button';

type ArticleProps = {
  bannerSrc: string;
  title: string;
  text: string;
};

function Article({ bannerSrc, title, text }: ArticleProps): ReactElement {
  return (
    <div className='article'>
      <div className='article__banner'>
        <ImageSkeleton imageSrc={bannerSrc} imageAlt="Illustration de la bannière de l'article" />
      </div>
      <div className='article__content'>
        <h3 className='article__content-title'>{title}</h3>
        <p className='article__content-text'>{text}</p>
        <Button text="Lire l'article" variant='secondary' />
      </div>
    </div>
  );
}

export default Article;
