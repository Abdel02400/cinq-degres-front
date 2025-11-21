import type { ReactElement } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useScroll } from '@hooks/useScroll';
import Header from '@components/Header/Header';
import Home from '@pages/Home/Home';
import Footer from '@components/Footer/Footer';
import ScrollButton from '@components/ScrollButton/ScrollButton';

function Router(): ReactElement {
  const { displayScrollButton } = useScroll();

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
      </Routes>
      <Footer />
      {displayScrollButton && <ScrollButton />}
    </>
  );
}

export default Router;
