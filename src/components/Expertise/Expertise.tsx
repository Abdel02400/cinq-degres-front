import { useState, type ReactElement } from 'react';
import Button from '@components/Button/Button';
import Accordion from '@components/Accordion/Accordion';

type ExpertiseProps = {
  title: string;
  icon: ReactElement;
  content: string | ReactElement;
  buttonText: string;
  isMobile?: boolean;
};

function Expertise({
  title,
  icon,
  content,
  buttonText,
  isMobile = false,
}: ExpertiseProps): ReactElement {
  const [animationOn, setAnimationOn] = useState<boolean>(false);

  const getTemplate = (): ReactElement => {
    return (
      <div
        className={`expertise${animationOn ? ' animation-on' : ''}`}
        onMouseEnter={() => setAnimationOn((prevState) => !prevState)}
        onMouseLeave={() => setAnimationOn((prevState) => !prevState)}
      >
        <div className='expertise__off'>
          {icon}
          <h3 className='expertise__title'>{title}</h3>
        </div>
        <div className='expertise__on'>
          <h3 className='expertise__title'>{title}</h3>
          <p className='expertise__text'>{content}</p>
          <Button text={buttonText} variant='secondary' />
        </div>
      </div>
    );
  };

  const getTemplateMobile = (): ReactElement => {
    return (
      <div className='expertise-mobile'>
        <Accordion
          title={
            <>
              {icon}
              {title}
            </>
          }
        >
          <p>{content}</p>
          <Button text={buttonText} variant='primary' />
        </Accordion>
      </div>
    );
  };

  return isMobile ? getTemplateMobile() : getTemplate();
}

export default Expertise;
