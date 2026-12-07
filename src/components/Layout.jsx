import { useRef } from 'react';
import Footer from './Footer.jsx';
import Header from './Header.jsx';

// Layout component used by all pages that wraps the page content with the header and footer
function Layout({ children }) {
  const mainRef = useRef(null);

  return (
    <>
      <Header />
      <main id="main-content" ref={mainRef} tabIndex={-1}>{children}</main>
      <Footer />
    </>
  );
}

export default Layout;
