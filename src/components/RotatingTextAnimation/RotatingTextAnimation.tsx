import { useEffect, useRef, type ReactElement } from 'react';

const CURRENT_CLASS: string = 'current';
const NEXT_CLASS: string = 'next';
const INTERVAL_DELAY = 3000;

type TwoOrMoreArray<T> = {
  0: T;
  1: T;
} & Array<T>;

type RotatingTextAnimationProps = {
  items: TwoOrMoreArray<string>;
};

function RotatingTextAnimation({ items }: RotatingTextAnimationProps): ReactElement {
  const initialized = useRef<boolean>(false);
  const elementsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const parentRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      updateElements();
    }
  }, []);

  const getTemplateElements = (): ReactElement[] => {
    const elements = [];

    for (let i = 0; i < items.length; i++) {
      elements.push(
        <span
          key={i}
          className={`rotating-text-animation__item${i === 0 ? ` ${CURRENT_CLASS}` : i === 1 ? ` ${NEXT_CLASS}` : ''}`}
          ref={(ref) => {
            elementsRef.current[i] = ref;
          }}
        >
          {items[i]}
        </span>,
      );
    }

    return elements;
  };

  const updateElements = () => {
    if (parentRef.current !== null)
      parentRef.current.style.height = `${elementsRef.current[0]?.offsetHeight}px`;

    setInterval(() => {
      let findCurrentWord: any = null;
      let findNextWord: any = null;

      elementsRef.current.forEach((element) => {
        if (element?.classList.contains(CURRENT_CLASS)) findCurrentWord = element;
        if (element?.classList.contains(NEXT_CLASS)) findNextWord = element;
      });

      findCurrentWord?.classList.remove(CURRENT_CLASS);
      findNextWord?.classList.remove(NEXT_CLASS);
      findNextWord?.classList.add(CURRENT_CLASS);
      if (findNextWord?.nextElementSibling)
        findNextWord?.nextElementSibling.classList.add(NEXT_CLASS);
      else elementsRef.current[0]?.classList.add(NEXT_CLASS);

      if (parentRef.current !== null)
        parentRef.current.style.height = `${findNextWord.offsetHeight}px`;
    }, INTERVAL_DELAY);
  };

  return (
    <span
      className='rotating-text-animation'
      ref={(ref) => {
        parentRef.current = ref;
      }}
    >
      {getTemplateElements()}
    </span>
  );
}

export default RotatingTextAnimation;
