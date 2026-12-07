import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import pageRoutes from '../routes.js';

function normalizePath(path) {
  return path === "/" ? path : path.replace(/\/$/, "");
}

// Set site title based on current page
function RouteTitle() {
  const { pathname } = useLocation();
  const pagePath = normalizePath(pathname);
  const pageTitle = pageRoutes.find(({ path }) => normalizePath(path) === pagePath)?.title;

  useEffect(() => {
    if (pageTitle) document.title = `${pageTitle} — Neha Rai`;
  }, [pageTitle]);

  return null;
}

export default RouteTitle;
