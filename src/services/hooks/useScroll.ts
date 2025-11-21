import { useEffect, useState } from 'react';

const VISIBLE_WITH_MIN_SCROLL = 300;

type UseScrollReturn = {
  displayScrollButton: boolean;
  scrollToTop: () => void;
};

export function useScroll(): UseScrollReturn {
  const [displayScrollButton, setDisplayScrollButton] = useState<boolean>(false);

  const toggleVisible = () => {
    const scrolled = document.documentElement.scrollTop;
    setDisplayScrollButton(scrolled > VISIBLE_WITH_MIN_SCROLL);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    toggleVisible();
    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  return {
    displayScrollButton,
    scrollToTop,
  };
}
