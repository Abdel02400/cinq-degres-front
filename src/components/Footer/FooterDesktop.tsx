import type { ReactElement } from 'react';
import FooterSocialNetwork from './FooterSocialNetwork';

function FooterDesktop(): ReactElement {
  return (
    <div className='footer-desktop'>
      <FooterSocialNetwork />
      <div className='footer-desktop__items'>
        <div className='footer-desktop__item'>
          <h2 className='footer-desktop__item-title'>Données & vie privée</h2>
          <ul className='footer-desktop__item-list'>
            <li className='footer-desktop__item-list-element'>Politique de confidentialité</li>
            <li className='footer-desktop__item-list-element'>Exercez vos droits</li>
            <li className='footer-desktop__item-list-element'>Mentions Légales</li>
            <li className='footer-desktop__item-list-element'>
              Accessibilité : partiellement conforme
            </li>
          </ul>
        </div>
        <div className='footer-desktop__item'>
          <h2 className='footer-desktop__item-title'>À propos</h2>
          <ul className='footer-desktop__item-list'>
            <li className='footer-desktop__item-list-element'>Nous rejoindre</li>
            <li className='footer-desktop__item-list-element'>Nous contacter</li>
            <li className='footer-desktop__item-list-element'>Plan du site</li>
          </ul>
        </div>
        <div className='footer-desktop__item'>
          <h2 className='footer-desktop__item-title'>Localisations</h2>
          <div className='footer-desktop__item-location-list'>
            <div className='footer-desktop__item-location-list-element'>
              <h3 className='footer-desktop__item-location-list-element__title'>Paris</h3>
              <p className='footer-desktop__item-location-list-element__content'>
                12 rue de la Bourse
                <br />
                75002 Paris
              </p>
            </div>
            <div className='footer-desktop__item-location-list-element'>
              <h3 className='footer-desktop__item-location-list-element__title'>Toulouse</h3>
              <p className='footer-desktop__item-location-list-element__content'>
                8 Grande rue de Nazareth
                <br />
                31000 Toulouse
              </p>
            </div>
            <div className='footer-desktop__item-location-list-element'>
              <h3 className='footer-desktop__item-location-list-element__title'>Bordeaux</h3>
              <p className='footer-desktop__item-location-list-element__content'>
                18 Rue de la Porte Dijeaux
                <br />
                33000 Bordeaux
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FooterDesktop;
