import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

// Leaflet benötigt echtes Layout – im jsdom-Test durch einen Platzhalter ersetzen.
vi.mock('./MapView', () => ({
  MapView: ({ label }: { label: string }) => <div role="region" aria-label={label} />,
}));

import App from './App';

describe('App', () => {
  it('zeigt Titel, Karte und Salinas-Schwerpunkt', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: '2 Tage Salamanca' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /Karte/ })).toBeInTheDocument();
    expect(screen.getByText(/Francisco de Salinas \(1513–1590\)/)).toBeInTheDocument();
  });

  it('enthält die OpenStreetMap-Attribution', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'OpenStreetMap-Mitwirkende' })).toHaveAttribute(
      'href',
      'https://www.openstreetmap.org/copyright',
    );
  });
});
