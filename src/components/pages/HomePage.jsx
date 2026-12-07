import { Link } from 'react-router-dom';
import Layout from '../Layout.jsx';

// Page info with number, title, description, and link
const paths = [
  ["01", "About Me", "Learn more about my background.", "/about/"],
  ["02", "Projects", "A selection of my work.", "/projects/"],
  ["03", "Resume", "An overview of my education and experience.", "/resume/"],
  ["04", "Interests", "A few of the things I enjoy.", "/interests/"],
  ["05", "Photos", "Moments from my travels.", "/gallery/"],
  ["06", "Contact", "Get in touch.", "/contact/"]
];

// Component for home page with intro and links to other pages
function HomePage() {
  return (
    <Layout>
      <section className="intro wrap">
        <div className="intro-col">
          <h1>Software Engineer in Test.<br />Master’s Student.</h1>
          <p className="intro-text">I’m a software engineer in test and a graduate student in Boston University’s Master of Science in Software Development program.</p>
        </div>
        <div className="intro-portrait">
          <div className="portrait-frame"><img src={`${import.meta.env.BASE_URL}images/ProfilePic.png`} alt="Profile picture of Neha Rai" /></div>
        </div>
      </section>
      <section className="home-path-section section-pad">
        <div className="wrap">
          <div className="section-heading">
            <h2>Explore the sections below to learn more about me.</h2>
          </div>
          <div className="home-path-grid">
            {paths.map(([number, title, description, to]) => (
              <Link className="home-path-card" to={to} key={to}>
                <span className="home-path-topline"><span>{number}</span><span aria-hidden="true">↗</span></span>
                <h3>{title}</h3><p>{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default HomePage;
