import type { ReactElement } from 'react';
import HomePresentation from './components/HomePresentation/HomePresentation';
import HomeExpertise from './components/HomeExpertise/HomeExpertise';
import HomeOffer from './components/HomeOffer/HomeOffer';
import HomePartner from './components/HomePartner/HomePartner';
import HomeJoinUs from './components/HomeJoinUs/HomeJoinUs';
import HomeActuality from './components/HomeActuality/HomeAcutality';
import HomeNeedSomething from './components/HomeNeedSomething/HomeNeedSomething';

function Home(): ReactElement {
  return (
    <div className='home'>
      <HomePresentation />
      <HomeExpertise />
      <HomeOffer />
      <HomePartner />
      <HomeJoinUs />
      <HomeActuality />
      <HomeNeedSomething />
    </div>
  );
}

export default Home;
