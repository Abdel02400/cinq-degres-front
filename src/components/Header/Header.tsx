import { useRef, useState, useEffect, type ReactElement } from 'react';
import Hamburger from '@components/Hamburger/Hamburger';
import ThemesSwitcher from '@components/ThemesSwitcher/ThemesSwitcher';
import ImageSkeleton from '@components/ImageSkeleton/ImageSkeleton';
import { useScreenSize } from '@hooks/useScreenSize';
import HeaderMobile from './HeaderMobile';
import HeaderDesktop from './HeaderDesktop';

function Header(): ReactElement {
  const [openMobileMenu, setOpenMobileMenu] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const { isLargeSize } = useScreenSize();

  useEffect(() => {
    if (isLargeSize && openMobileMenu) setOpenMobileMenu(false);
    else if (!isLargeSize && openMobileMenu) {
      document.getElementsByTagName('body')[0].style.overflow = 'hidden';
      headerRef.current?.classList.add('header__is-open');
    } else {
      document.getElementsByTagName('body')[0].style.overflow = 'initial';
      headerRef.current?.classList.remove('header__is-open');
    }
  }, [openMobileMenu, isLargeSize]);

  return (
    <header className='header' ref={headerRef}>
      <div className='header__content container__header-and-footer'>
        <div className='header__logo'>
          {isLargeSize ? (
            <ImageSkeleton imageSrc='logo-big.png' imageAlt='logo du site internet cinq degrès' />
          ) : (
            <ImageSkeleton imageSrc='logo-small.png' imageAlt='logo du site internet cinq degrès' />
          )}
        </div>
        {openMobileMenu && <HeaderMobile />}
        {!isLargeSize ? (
          <div className='header__side'>
            <Hamburger
              openMobileHeader={openMobileMenu}
              setOpenMobileHeader={() => setOpenMobileMenu((prevState) => !prevState)}
            />
          </div>
        ) : (
          <>
            <HeaderDesktop />
            <ThemesSwitcher />
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
