import { useEffect, useRef, useState, type PropsWithChildren, type ReactElement } from 'react';
import { clsx } from '@utils/utils';
import ArrowIcon from '@components/icons/ArrowIcon';

type Props = {
  title: string | ReactElement;
  defaultState?: 'open' | 'close';
};

function Accordion({ title, defaultState = 'close', children }: PropsWithChildren<Props>) {
  const [open, setOpen] = useState<boolean>(defaultState === 'open');
  const itemsRef = useRef<HTMLDivElement | null>(null);
  const animationDuration =
    parseFloat(
      getComputedStyle(document.documentElement)
        .getPropertyValue('--open-list-animation-duration')
        .replace('s', ''),
    ) * 1000;

  useEffect(() => {
    if (itemsRef.current === null) return;
    if (open) {
      itemsRef.current.style.maxHeight = `${itemsRef.current.scrollHeight}px`;
      setTimeout(() => {
        itemsRef.current!.style.maxHeight = 'none';
      }, animationDuration);
    } else {
      itemsRef.current.style.maxHeight = `${itemsRef.current.scrollHeight}px`;
      setTimeout(() => {
        if (itemsRef.current === null) return;
        itemsRef.current!.style.maxHeight = '0';
      }, 0);
    }
  }, [open]);

  return (
    <div className={clsx('accordion', open && 'accordion--open')}>
      <h3 className='accordion__title' onClick={() => setOpen((prevState) => !prevState)}>
        <span className='accordion__title-text'>{title}</span>
        <ArrowIcon />
      </h3>
      <div className='accordion__content' ref={itemsRef}>
        {children}
      </div>
    </div>
  );
}

export default Accordion;
