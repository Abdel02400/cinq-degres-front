import type { ReactElement } from 'react';
import { STEPS } from '@config/steps';
import ArrowIcon from '@components/icons/ArrowIcon';

function HeaderDesktop(): ReactElement {
  const getTemplateLink = (): ReactElement[] => {
    return STEPS.map((step, key) => {
      return (
        <li key={key} className='header-desktop__link'>
          {step.name}
          {'submenu' in step && <ArrowIcon />}
        </li>
      );
    });
  };

  return (
    <nav className='header-desktop'>
      <ul className='header-desktop__links'>{getTemplateLink()}</ul>
    </nav>
  );
}

export default HeaderDesktop;
