import type { ReactElement } from 'react';

function TitleAnimationIcon(): ReactElement {
  return (
    <span className='icon'>
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 500 150'
        preserveAspectRatio='none'
        aria-hidden='true'
        role='presentation'
        data-accessibility-processed='true'
      >
        <path
          strokeWidth={9}
          stroke='#F7B17D'
          fill='none'
          d='M7.7,145.6C109,125,299.9,116.2,401,121.3c42.1,2.2,87.6,11.8,87.3,25.7'
        />
      </svg>
    </span>
  );
}

export default TitleAnimationIcon;
