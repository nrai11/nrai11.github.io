# Neha Rai CS601 Project

This project implements a personal portfolio for me. It is built with React and Vite, and contains a biography, interests, projects, a resume, a photo gallery, and contact form with validation.
The gallery page has interactive photos which can be clicked to open a dialog to view each image.
The contact form page allows the user to enter a message which then opens the user's email application. 

## Install and run

Install dependencies and start the development server:

```powershell
npm install
npm run dev
```

## Build and preview

Create and preview the production site:

```powershell
npm run build
npm run preview
```

The build pre-renders HTML for all seven routes under `dist/` so that page content and navigation are available without JavaScript.

## Deploy to GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys the site from the default branch. The workflow publishes the generated `dist/` directory instead of the source `index.html`.

## Code structure

- `src/main.jsx` loads stylesheets and mounts the app in development
- `src/App.jsx` renders the React Router routes
- `src/routes.js` defines each route, page title, and generated HTML file
- `src/components/` contains page and shared components
- `src/styles.css` contains global and shared styling
- `src/styles/` contains page-specific stylesheets
- `scripts/prerender.js` generates static HTML for each route
- `public/images/` contains site images

## Extra credit: Flexbox and Grid

The site uses CSS Grid for layouts that need rows and columns, such as the home-page cards, interest cards, project cards, photo gallery, and the resume and contact page layouts. These grids also use media queries to reduce the number of columns on smaller screens as responsive styling.

Flexbox is used to align items in one direction for the header navigation, footer, project-card details, and form controls. Some card contents use column flex layouts to stack their content. 

## Extra credit: SVG

The Gallery page uses inline SVG to create an interactive travel map. The map uses a `<rect>` for the background and loads the world outline from `public/images/world.svg` as an SVG `<image>`. Each destination is drawn over the map as a `<circle>` marker with a `<text>` label. The SVG `viewBox` scales the map and markers together for different screen sizes.

Each marker acts as a button and selecting one opens the destination's photo in a dialog.

## Validation

The CSS has been validated using the [W3C CSS Validator](https://jigsaw.w3.org/css-validator/).

The site has been tested on Firefox, Chrome, and Edge to ensure it works on all three.

App.test.jsx implements a test to ensure all routes work correctly. Run the test using:

```powershell
npm test
```
