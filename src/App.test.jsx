import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import App from './App.jsx';

afterEach(cleanup);

describe('site routes', () => {
  // Test for site routes
  it.each([
    { path: '/', title: 'Home' },
    { path: '/about/', title: 'About' },
    { path: '/interests/', title: 'Interests' },
    { path: '/projects/', title: 'Projects' },
    { path: '/resume/', title: 'Resume' },
    { path: '/gallery/', title: 'Gallery' },
    { path: '/contact/', title: 'Contact' }
  ])('renders the $title page', async ({ path, title }) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('main')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 1 })).toBeTruthy();
    await waitFor(() => expect(document.title).toBe(`${title} — Neha Rai`));
  });
});
