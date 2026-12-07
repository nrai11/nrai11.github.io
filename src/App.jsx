import { Route, Routes } from 'react-router-dom';
import RouteTitle from './components/RouteTitle.jsx';
import pageRoutes from './routes.js';

// Main application component, sets up routing for site
function App() {
  return (
    <>
      <RouteTitle />
      <Routes>
        {pageRoutes.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Routes>
    </>
  );
}

export default App;
