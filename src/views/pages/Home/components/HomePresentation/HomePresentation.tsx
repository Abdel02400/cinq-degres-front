import type { ReactElement } from 'react';
import HomePresentationAgency from './HomePresentationAgency';
import HomePresentationStats from './HomePresentationStats';

function HomePresentation(): ReactElement {
  return (
    <div className='home-presentation'>
      <HomePresentationAgency />
      <HomePresentationStats />
    </div>
  );
}

export default HomePresentation;
