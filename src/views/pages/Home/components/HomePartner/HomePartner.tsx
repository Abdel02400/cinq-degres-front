import { type ReactElement } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import ImageSkeleton from '@components/ImageSkeleton/ImageSkeleton';
import Button from '@components/Button/Button';
import Title from '@components/Title/Title';
import { useScreenSize } from '@hooks/useScreenSize';

const logoSrc = [
  'https://www.5degres.com/wp-content/uploads/2024/02/France-tv-logo.png',
  'https://www.5degres.com/wp-content/uploads/2021/08/Tarkett.png',
  'https://www.5degres.com/wp-content/uploads/2024/02/SNCF-Connect-logo.png',
  'https://www.5degres.com/wp-content/uploads/2024/02/Pathe-Logo.png',
  'https://www.5degres.com/wp-content/uploads/2024/02/Engie-logo.png',
  'https://www.5degres.com/wp-content/uploads/2024/02/BNP-Paribas-Logo.png',
  'https://www.5degres.com/wp-content/uploads/2024/02/Samsung-Logo.png',
  'https://www.5degres.com/wp-content/uploads/2024/02/Marionnaud-Logo.png',
  'https://www.5degres.com/wp-content/uploads/2024/02/Groupama-Logo.png',
  'https://www.5degres.com/wp-content/uploads/2024/02/Maison-du-monde-logo.png',
  'https://www.5degres.com/wp-content/uploads/2024/02/Logo-Renault-Digital-768x480.jpeg',
  'https://www.5degres.com/wp-content/uploads/2024/02/Schneider-Logo.png',
  'https://www.5degres.com/wp-content/uploads/2024/02/Boursorama-Logo.webp',
  'https://www.5degres.com/wp-content/uploads/2024/02/Airbus-logo.png',
  'https://www.5degres.com/wp-content/uploads/2024/02/Infomil-logo.jpeg',
  'https://www.5degres.com/wp-content/uploads/2024/02/Safran-Logo.png',
  'https://www.5degres.com/wp-content/uploads/2023/03/Carrefour-Logo-1-e1679072699881.png',
  'https://www.5degres.com/wp-content/uploads/2025/02/CreditMutuelARKEA-768x768.png',
  'https://www.5degres.com/wp-content/uploads/2025/02/Electricite_de_France_logo.svg-768x327.png',
  'https://www.5degres.com/wp-content/uploads/2025/02/Logo_Betclic_2019.svg-768x263.png',
  'https://www.5degres.com/wp-content/uploads/2025/02/Logo_CDiscount_2024.svg-768x165.png',
  'https://www.5degres.com/wp-content/uploads/2025/02/Logo_MATMUT_2022.svg-768x139.png',
  'https://www.5degres.com/wp-content/uploads/2024/02/BPCE-logo.png',
  'https://www.5degres.com/wp-content/uploads/2021/08/radiofrance2.png',
];

function HomePartner(): ReactElement {
  const { isLargeSize, isMediumSize } = useScreenSize();

  const getSwiperTemplate = () => {
    return logoSrc?.map((src: string, key: number) => {
      return (
        <SwiperSlide key={key}>
          <ImageSkeleton imageSrc={src} externalSrc={true} imageAlt='logo' />
        </SwiperSlide>
      );
    });
  };

  return (
    <div className='home-partner container'>
      <Title text='Nos partenaires' />
      <Swiper
        slidesPerView='auto'
        speed={8000}
        spaceBetween={isMediumSize ? 80 : 40}
        preventInteractionOnTransition={true}
        loop={true}
        autoplay={{
          delay: 1,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]}
        className='swiper-logo'
      >
        {getSwiperTemplate()}
      </Swiper>
      <Button text='Voir tous nos partenaires' displayIcon={true} variant='primary' />
      {isLargeSize && (
        <div className='home-partner__palm-leaf'>
          <ImageSkeleton
            imageSrc='illustration_feuille-palmier.png'
            imageAlt="Illustration d'une feuille de plamier"
          />
        </div>
      )}
    </div>
  );
}

export default HomePartner;
