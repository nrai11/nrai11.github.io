import { Link } from 'react-router-dom';

// Footer component with site info and links
function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Link className="logo" to="/">NR<span>.</span></Link>
        <p>Made by Neha Rai.</p>
        <div className="footer-links">
          <Link to="/contact/">Contact Me</Link>
          <a href="https://www.linkedin.com/in/neha-rai-8b5a09170/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <small>© 2026 Neha Rai</small>
      </div>
    </footer>
  );
}

export default Footer;
