import React from 'react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { createServer } from 'vite';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const distDirectory = resolve(projectRoot, 'dist');

const vite = await createServer({
  configFile: resolve(projectRoot, 'vite.config.js'),
  root: projectRoot,
  appType: 'custom',
  server: { middlewareMode: true },
  logLevel: 'error'
});
const base = vite.config.base;

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const { default: pageRoutes } = await vite.ssrLoadModule('/src/routes.js');
  const templatePath = resolve(distDirectory, 'index.html');
  const template = await readFile(templatePath, 'utf8');
  const rootPlaceholder = '<div id="root"></div>';

  if (!template.includes(rootPlaceholder)) {
    throw new Error(`Could not find the app root placeholder in ${templatePath}.`);
  }

  for (const route of pageRoutes) {
    const location = `${base.replace(/\/$/, '')}${route.path}` || '/';
    const appMarkup = renderToString(
      React.createElement(
        StaticRouter,
        { basename: base, location },
        React.createElement(App)
      )
    );
    const outputPath = resolve(distDirectory, route.output);
    const html = template
      .replace(rootPlaceholder, `<div id="root">${appMarkup}</div>`)
      .replace(/<title>.*?<\/title>/, `<title>${route.title} — Neha Rai</title>`);

    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html, 'utf8');
  }
} finally {
  await vite.close();
}
