import type { ReactElement } from 'react';
import ArrowIcon from '@components/icons/ArrowIcon';
import { useScroll } from '@hooks/useScroll';

function ScrollButton(): ReactElement {
  const { scrollToTop } = useScroll();
  return (
    <div className='scroll-button' onClick={scrollToTop}>
      <ArrowIcon />
    </div>
  );
}

export default ScrollButton;
