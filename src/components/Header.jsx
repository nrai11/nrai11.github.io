import { Link, NavLink } from 'react-router-dom';

// Navigation items for the header with path and label
const navigation = [
  { to: "/", label: "Home", end: true },
  { to: "/about/", label: "About" },
  { to: "/interests/", label: "Interests" },
  { to: "/projects/", label: "Projects" },
  { to: "/resume/", label: "Resume" },
  { to: "/gallery/", label: "Gallery" }
];

// Component for the header with logo and navigation links
function Header() {
  return (
    <header className="site-header">
      <Link className="logo" to="/" aria-label="Neha Rai, home">NR<span>.</span></Link>
      <nav className="primary-nav" aria-label="Main navigation">
        {navigation.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end}>{label}</NavLink>
        ))}
        <NavLink className="nav-contact" to="/contact/">
          Contact Me <span aria-hidden="true">↗</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
