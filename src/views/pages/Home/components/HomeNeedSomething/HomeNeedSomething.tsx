import type { ReactElement } from 'react';
import ImageSkeleton from '@components/ImageSkeleton/ImageSkeleton';
import Button from '@components/Button/Button';
import RotatingTextAnimation from '@components/RotatingTextAnimation/RotatingTextAnimation';
import { useScreenSize } from '@hooks/useScreenSize';
import HomeNeedSomethingMap from './HomeNeedSomethingMap';

function HomeNeedSomething(): ReactElement {
  const { isLargeSize, isMediumSize } = useScreenSize();

  return (
    <div className='home-need-something container'>
      <div className='home-need-something__block'>
        {isLargeSize && (
          <div className='home-need-something__plant'>
            <ImageSkeleton
              imageSrc='illustration_plante.png'
              imageAlt="Illustration d'une plante"
            />
          </div>
        )}
        <div className='home-need-something__block-content'>
          <h2 className='home-need-something__block-content__title'>
            Vous avez un besoin en
            <RotatingTextAnimation
              items={[
                'Product Management ?',
                'Product Design ?',
                'Product Development ?',
                'Product Quality ?',
                'Product Data/IA ?',
              ]}
            />
          </h2>
          <p className='home-need-something__block-content__text'>Rencontrons-nous !</p>
          {!isMediumSize && <HomeNeedSomethingMap />}
          <div className='home-need-something__block-content__actions'>
            <Button text="J'ai un projet" variant='primary-alternative'></Button>
            <Button text='Découvrir nos agences' variant='secondary-alternative'></Button>
          </div>
        </div>
        {isMediumSize && <HomeNeedSomethingMap />}
      </div>
    </div>
  );
}

export default HomeNeedSomething;
