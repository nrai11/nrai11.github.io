import HomePage from './components/pages/HomePage.jsx';
import AboutPage from './components/pages/AboutPage.jsx';
import InterestsPage from './components/pages/InterestsPage.jsx';
import ProjectsPage from './components/pages/ProjectsPage.jsx';
import ResumePage from './components/pages/ResumePage.jsx';
import GalleryPage from './components/pages/GalleryPage.jsx';
import ContactPage from './components/pages/ContactPage.jsx';

// Define routes with path, output file, title, and component for each page
const pageRoutes = [
  { path: '/', output: 'index.html', title: 'Home', Component: HomePage },
  { path: '/about/', output: 'about/index.html', title: 'About', Component: AboutPage },
  { path: '/interests/', output: 'interests/index.html', title: 'Interests', Component: InterestsPage },
  { path: '/projects/', output: 'projects/index.html', title: 'Projects', Component: ProjectsPage },
  { path: '/resume/', output: 'resume/index.html', title: 'Resume', Component: ResumePage },
  { path: '/gallery/', output: 'gallery/index.html', title: 'Gallery', Component: GalleryPage },
  { path: '/contact/', output: 'contact/index.html', title: 'Contact', Component: ContactPage }
];

export default pageRoutes;
