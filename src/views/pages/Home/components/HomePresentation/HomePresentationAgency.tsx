import type { ReactElement } from 'react';
import Button from '@components/Button/Button';
import ImageSkeleton from '@components/ImageSkeleton/ImageSkeleton';
import { useScreenSize } from '@hooks/useScreenSize';

function HomePresentationAgency(): ReactElement {
  const { isMediumSize } = useScreenSize();

  return (
    <div className='home-presentation-agency container'>
      <div className='home-presentation-agency__content'>
        <h1 className='home-presentation-agency__content-title'>
          Agence de conseil en Produit digital
          <span className='home-presentation-agency__content-title__pastille'></span>
        </h1>
        <p className='home-presentation-agency__content-text'>
          Nous sommes des puristes du Produit dans un monde réaliste. Nous concevons et faisons
          vivre les Produits digitaux de nos clients de manière durable.
        </p>
        <Button text='Qui sommes-nous ?' variant='primary'></Button>
      </div>
      <div className='home-presentation-agency__images'>
        <div className='home-presentation-agency__images-principal'>
          <ImageSkeleton imageSrc='digital-agency.png' imageAlt='Agence conseil produit digital' />
        </div>
        {isMediumSize && (
          <div className='home-presentation-agency__abstract-plant'>
            <ImageSkeleton
              imageSrc='illustration_plante-abstraite-white.png'
              imageAlt='Illustartion de plante'
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePresentationAgency;
