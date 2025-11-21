import ArrowIcon from '@components/icons/ArrowIcon';
import type { ReactElement } from 'react';

type btnType = 'button' | 'submit';

type Props = {
  text: string;
  handleClick?: () => void;
  type?: btnType;
  displayIcon?: boolean;
  variant?: 'primary' | 'primary-alternative' | 'secondary' | 'secondary-alternative';
};

function Button(props: Props): ReactElement {
  const {
    text,
    handleClick = undefined,
    type = 'button',
    displayIcon = false,
    variant = 'primary',
  } = props;
  return (
    <button type={type} className={`button button__${variant}`} onClick={handleClick}>
      {text}
      {displayIcon && <ArrowIcon />}
    </button>
  );
}

export default Button;
