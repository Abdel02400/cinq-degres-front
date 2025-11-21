import type { ReactElement } from 'react';
import Button from '@components/Button/Button';
import ImageSkeleton from '@components/ImageSkeleton/ImageSkeleton';
import Title from '@components/Title/Title';
import { useScreenSize } from '@hooks/useScreenSize';

function HomeJoinUs(): ReactElement {
  const { isLargeSize } = useScreenSize();

  return (
    <div className='home-join-us container'>
      <div className='home-join-us__block'>
        <div className='home-join-us__image'>
          <ImageSkeleton imageSrc='join-us.png' imageAlt='Pourquoi nous rejoindre ?' />
        </div>
        <div className='home-join-us__content'>
          <Title text='Pourquoi nous rejoindre ?' elementsNumberForAnimation={3} />
          <p className='home-join-us__content-text'>
            Parce que vous êtes passionné du Produit et vous souhaitez vous investir dans une
            réussite collective. Nous vous offrons l’opportunité, le soutien et les moyens de
            concrétiser vos idées !
          </p>
          <Button text='5 raisons de nous rejoindre' variant='primary'></Button>
        </div>
        {isLargeSize && (
          <div className='home-join-us__abstract-plant'>
            <ImageSkeleton
              imageSrc='illustration_plante-abstraite.png'
              imageAlt='Illustartion de plante'
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default HomeJoinUs;
