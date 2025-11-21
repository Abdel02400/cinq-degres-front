import type { ReactElement } from 'react';
import Button from '@components/Button/Button';
import ImageSkeleton from '@components/ImageSkeleton/ImageSkeleton';

type OfferProps = {
  title: string;
  icon: ReactElement;
  text: ReactElement | string;
  displayPlant?: boolean;
};

function Offer({ title, icon, text, displayPlant = false }: OfferProps): ReactElement {
  return (
    <div className='offer'>
      {displayPlant && (
        <div className='offer__abstract-plant'>
          <ImageSkeleton
            imageSrc='illustration_plante-abstraite-2.png'
            imageAlt='Illustartion de plante'
          />
        </div>
      )}
      <h3 className='offer__title'>
        {icon} {title}
      </h3>
      <p className='offer__text'>{text}</p>
      <Button text='Découvrir' variant='secondary' />
    </div>
  );
}

export default Offer;
