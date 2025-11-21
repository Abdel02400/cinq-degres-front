import { useEffect, useState } from 'react';

type UseScreenSizeReturn = {
  isLargeSize: boolean;
  isMediumSize: boolean;
  isSmallSize: boolean;
};

export function useScreenSize(): UseScreenSizeReturn {
  const largeBreakpoint = getComputedStyle(document.documentElement).getPropertyValue(
    '--large-breakpoint',
  );
  const mediumBreakpoint = getComputedStyle(document.documentElement).getPropertyValue(
    '--medium-breakpoint',
  );
  const smallBreakpoint = getComputedStyle(document.documentElement).getPropertyValue(
    '--small-breakpoint',
  );
  const [isLargeSize, setIsLargeSize] = useState<boolean>(false);
  const [isMediumSize, setIsMediumSize] = useState<boolean>(false);
  const [isSmallSize, setIsSmallSize] = useState<boolean>(false);

  useEffect(() => {
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const onResize = () => {
    setIsLargeSize(window.matchMedia(`(min-width: ${largeBreakpoint})`).matches);
    setIsMediumSize(window.matchMedia(`(min-width: ${mediumBreakpoint})`).matches);
    setIsSmallSize(window.matchMedia(`(max-width: ${smallBreakpoint})`).matches);
  };

  return {
    isLargeSize,
    isMediumSize,
    isSmallSize,
  };
}
