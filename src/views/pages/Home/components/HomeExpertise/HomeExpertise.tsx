import type { ReactElement } from 'react';
import Expertise from '@components/Expertise/Expertise';
import ManagementIcon from '@components/icons/ManagementIcon';
import DesignIcon from '@components/icons/DesignIcon';
import DevelopmentIcon from '@components/icons/DevelopmentIcon';
import QualityIcon from '@components/icons/QualityIcon';
import DataIcon from '@components/icons/DataIcon';
import ImageSkeleton from '@components/ImageSkeleton/ImageSkeleton';
import Title from '@components/Title/Title';
import { useScreenSize } from '@hooks/useScreenSize';

function HomeExpertise(): ReactElement {
  const { isLargeSize, isSmallSize } = useScreenSize();

  return (
    <div className='home-expertise container'>
      <div className='home-expertise__content'>
        {isLargeSize && (
          <div className='home-expertise__plant'>
            <ImageSkeleton
              imageSrc='illustration_plantes-tombantes.png'
              imageAlt='Illustration de plantes tombante'
            />
          </div>
        )}
        <Title text='Nos expertises en Produit digital' elementsNumberForAnimation={2} />
        <div className='home-expertise__items'>
          <Expertise
            icon={<ManagementIcon />}
            title='Product Management'
            content='Pilotez la stratégie de vos Produits.'
            buttonText='Voir le Product Management'
            isMobile={isSmallSize}
          />
          <Expertise
            icon={<DesignIcon />}
            title='Product Design'
            content='Concevez des expériences centrées utilisateurs.'
            buttonText='Voir le Product Design'
            isMobile={isSmallSize}
          />
          <Expertise
            icon={<DevelopmentIcon />}
            title='Product Development'
            content='Déployez des Produits digitaux innovants.'
            buttonText='Voir le Product Development'
            isMobile={isSmallSize}
          />
          <Expertise
            icon={<QualityIcon />}
            title='Product Quality'
            content='Garantissez la fiabilité et l’excellence de vos Produits.'
            buttonText='Voir le Product Quality'
            isMobile={isSmallSize}
          />
          <Expertise
            icon={<DataIcon />}
            title='Product Data/IA'
            content='Exploitez des données avec précision et efficacité.'
            buttonText='Voir le Product Data/IA'
            isMobile={isSmallSize}
          />
        </div>
      </div>
    </div>
  );
}

export default HomeExpertise;
