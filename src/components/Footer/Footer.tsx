import type { ReactElement } from 'react';
import ImageSkeleton from '@components/ImageSkeleton/ImageSkeleton';
import WebsiteCarbon from '@components/WebsiteCarbon/WebsiteCarbon';
import { useScreenSize } from '@hooks/useScreenSize';
import FooterMobile from './FooterMobile';
import FooterDesktop from './FooterDesktop';

function Footer(): ReactElement {
  const { isLargeSize, isMediumSize } = useScreenSize();

  return (
    <footer className='footer container__header-and-footer'>
      {isLargeSize && (
        <div className='footer__birds'>
          <ImageSkeleton imageSrc='illustration_oiseaux.png' imageAlt="Illustration d'oiseux" />
        </div>
      )}
      {isMediumSize ? <FooterDesktop /> : <FooterMobile />}
      {isLargeSize && <WebsiteCarbon />}
    </footer>
  );
}

export default Footer;
