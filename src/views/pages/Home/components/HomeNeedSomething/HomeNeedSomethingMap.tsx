import type { ReactElement } from 'react';
import ImageSkeleton from '@components/ImageSkeleton/ImageSkeleton';
import Tooltip from '@components/Tooltip/Tooltip';
import MapTooltipIcon from '@components/icons/MapTooltipIcon';

function HomeNeedSomethingMap(): ReactElement {
  return (
    <div className='home-need-something__block-map'>
      <ImageSkeleton imageSrc='french-map.png' imageAlt='Carte de la France' />
      <span className='home-need-something__block-map__tooltip tooltip-paris'>
        <Tooltip
          content={
            <div className='home-need-something__block-map__tooltip-content'>
              <p className='home-need-something__block-map__tooltip-content__title'>Paris</p>
              <p>01 40 26 53 64</p>
              <p>12 rue de la Bourse</p>
              <p>75002 Paris</p>
            </div>
          }
        >
          <MapTooltipIcon />
        </Tooltip>
      </span>
      <span className='home-need-something__block-map__tooltip tooltip-bordeaux'>
        <Tooltip
          content={
            <div className='home-need-something__block-map__tooltip-content'>
              <p className='home-need-something__block-map__tooltip-content__title'>Bordeaux</p>
              <p>05 34 53 01 62</p>
              <p>18 rue de la porte Dijeaux</p>
              <p>33000 Bordeaux</p>
            </div>
          }
        >
          <MapTooltipIcon />
        </Tooltip>
      </span>
      <span className='home-need-something__block-map__tooltip tooltip-toulouse'>
        <Tooltip
          content={
            <div className='home-need-something__block-map__tooltip-content'>
              <p className='home-need-something__block-map__tooltip-content__title'>Toulouse</p>
              <p>05 34 53 01 62</p>
              <p>8 Grande rue de Nazareth</p>
              <p>31000 Toulouse</p>
            </div>
          }
        >
          <MapTooltipIcon />
        </Tooltip>
      </span>
    </div>
  );
}

export default HomeNeedSomethingMap;
