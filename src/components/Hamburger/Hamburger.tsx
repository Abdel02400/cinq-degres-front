import { type ReactElement } from 'react';

type Props = {
  openMobileHeader: boolean;
  setOpenMobileHeader: () => void;
};

function Hamburger({ setOpenMobileHeader, openMobileHeader }: Props): ReactElement {
  return (
    <div className={`hamburger${openMobileHeader ? ' active' : ''}`} onClick={setOpenMobileHeader}>
      <span className='hamburger__item'></span>
    </div>
  );
}

export default Hamburger;
