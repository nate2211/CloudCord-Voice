import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';

test('renders the website navigation and privacy link', () => {
    render(<HelmetProvider><MemoryRouter initialEntries={['/unknown']}><App /></MemoryRouter></HelmetProvider>);
    expect(screen.getByRole('link', { name: /privacy & advertising/i })).toBeInTheDocument();
});

test('website directory renders affiliate disclosure and creator spotlight', () => {
    render(<HelmetProvider><MemoryRouter initialEntries={['/websites']}><App /></MemoryRouter></HelmetProvider>);
    expect(screen.getByRole('heading', { name: /our websites & creator network/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Visit MusicStudioLab' })).toHaveAttribute('href', 'https://musicstudiolab.com/');
    expect(screen.getByText(/as an amazon associate i earn/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /shop his depop/i })).toHaveAttribute('href', 'https://www.depop.com/unusualsuspectsclothing/');
});
