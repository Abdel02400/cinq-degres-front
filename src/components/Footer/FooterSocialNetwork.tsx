import type { ReactElement } from 'react';
import ImageSkeleton from '@components/ImageSkeleton/ImageSkeleton';
import LinkedinIcon from '@components/icons/LinkedinIcon';
import InstagramIcon from '@components/icons/InstagramIcon';

function FooterSocialNetwork(): ReactElement {
  return (
    <div className='footer-social-network'>
      <div className='footer-social-network__logo'>
        <ImageSkeleton imageSrc='logo-footer.png' imageAlt='logo du site internet cinq degrès' />
      </div>
      <div className='footer-social-network__icon'>
        <LinkedinIcon />
        <InstagramIcon />
      </div>
    </div>
  );
}

export default FooterSocialNetwork;
