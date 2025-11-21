import type { ReactElement } from 'react';
import { removeMultipleSpaceFromString } from '@utils/utils';
import TitleAnimationIcon from '@components/icons/TitleAnimationIcon';

type TitleProps = {
  text: string;
  isAnimatedTitle?: boolean;
  elementsNumberForAnimation?: number;
};

function Title({
  text,
  isAnimatedTitle = true,
  elementsNumberForAnimation = 1,
}: TitleProps): ReactElement {
  const formatedTitle = (value: string): ReactElement | string => {
    const stringToArray = removeMultipleSpaceFromString(value).split(' ');

    if (stringToArray.length < 2) return value;

    return (
      <>
        {stringToArray.slice(0, stringToArray.length - elementsNumberForAnimation).join(' ')}{' '}
        <span className='title__animation'>
          {stringToArray.slice(-elementsNumberForAnimation).join(' ')}
          <TitleAnimationIcon />
        </span>
      </>
    );
  };

  return <h2 className='title'>{isAnimatedTitle ? formatedTitle(text) : text}</h2>;
}

export default Title;
