import type { ReactElement } from 'react';
import { STEPS } from '@config/steps';
import Accordion from '@components/Accordion/Accordion';

function HeaderMobile(): ReactElement {
  const getTemplateLink = (): ReactElement[] => {
    return STEPS.map((step, key) => {
      if ('submenu' in step) {
        return (
          <div key={key} className='header-mobile__link-with-submenu'>
            <Accordion title={step.name}>
              {step.submenu?.map((link, index) => {
                return <p key={index}>{link}</p>;
              })}
            </Accordion>
          </div>
        );
      } else {
        return (
          <li key={key} className='header-mobile__link'>
            {step.name}
          </li>
        );
      }
    });
  };

  return (
    <nav className='header-mobile'>
      <ul className='header-mobile__links'>{getTemplateLink()}</ul>
    </nav>
  );
}

export default HeaderMobile;
