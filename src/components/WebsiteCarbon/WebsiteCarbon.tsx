import type { ReactElement } from 'react';

function WebsiteCarbon(): ReactElement {
  return (
    <div className='website-carbon'>
      <div className='website-carbon__content'>
        <p className='website-carbon__content-stats'>
          0.08g of CO<sub>2</sub>/view
        </p>
        <p className='website-carbon__content-link'>Website Carbon</p>
      </div>
      <p className='website-carbon__comment'>Cleaner than 92% of pages tested</p>
    </div>
  );
}

export default WebsiteCarbon;
