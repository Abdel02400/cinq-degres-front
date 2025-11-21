import type { ReactElement } from 'react';
import Accordion from '@components/Accordion/Accordion';
import FooterSocialNetwork from './FooterSocialNetwork';

function FooterMobile(): ReactElement {
  return (
    <div className='footer-mobile'>
      <Accordion title='Données & vie privée'>
        <ul className='footer-mobile__links'>
          <li className='footer-mobile__link'>Politique de confidentialité</li>
          <li className='footer-mobile__link'>Exercez vos droits</li>
          <li className='footer-mobile__link'>Mentions Légales</li>
          <li className='footer-mobile__link'>Accessibilité : partiellement conforme</li>
        </ul>
      </Accordion>
      <Accordion title='À propos'>
        <ul className='footer-mobile__links'>
          <li className='footer-mobile__link'>Nous rejoindre</li>
          <li className='footer-mobile__link'>Nous contacter</li>
          <li className='footer-mobile__link'>Plan du site</li>
        </ul>
      </Accordion>
      <Accordion title='Localisations'>
        <div className='footer-mobile__location-items'>
          <div className='footer-mobile__location-item'>
            <p className='footer-mobile__location-item__title'>Paris</p>
            <p className='footer-mobile__location-item__content'>
              12 rue de la Bourse
              <br />
              75002 Paris
            </p>
          </div>
          <div className='footer-mobile__location-item'>
            <p className='footer-mobile__location-item__title'>Toulouse</p>
            <p className='footer-mobile__location-item__content'>
              8 Grande rue de Nazareth
              <br />
              31000 Toulouse
            </p>
          </div>
          <div className='footer-mobile__location-item'>
            <p className='footer-mobile__location-item__title'>Bordeaux</p>
            <p className='footer-mobile__location-item__content'>
              18 Rue de la Porte Dijeaux
              <br />
              33000 Bordeaux
            </p>
          </div>
        </div>
      </Accordion>
      <FooterSocialNetwork />
    </div>
  );
}

export default FooterMobile;
