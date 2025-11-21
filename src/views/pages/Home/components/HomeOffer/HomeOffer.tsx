import type { ReactElement } from 'react';
import Offer from '@components/Offer/Offer';
import DiagnosticIcon from '@components/icons/DiagnosticIcon';
import AuditIcon from '@components/icons/AuditIcon';
import Title from '@components/Title/Title';
import { useScreenSize } from '@hooks/useScreenSize';

function HomeOffer(): ReactElement {
  const { isLargeSize } = useScreenSize();

  return (
    <div className='home-offer'>
      <div className='home-offer__content container'>
        <Title text='Nos offres' />
        <div className='home-offer__items'>
          <Offer
            title='Diagnostic de maturité'
            icon={<DiagnosticIcon />}
            text={
              <>
                Votre organisation Produit est-elle vraiment alignée avec vos objectifs stratégiques
                ? Notre outil vous aide à identifier rapidement vos axes d’amélioration et à engager
                les bonnes actions.
              </>
            }
            displayPlant={isLargeSize}
          />
          <Offer
            title='Audit d’accessibilité'
            icon={<AuditIcon />}
            text={
              <>
                Anticipez les obligations réglementaires et rendez votre Produit réellement
                inclusif. Nous réalisons un audit structuré et orienté solution, avec un diagnostic
                clair et des recommandations concrètes.
              </>
            }
          />
        </div>
      </div>
    </div>
  );
}

export default HomeOffer;
