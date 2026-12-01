import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';

test('renders the website navigation and privacy link', () => {
    render(<HelmetProvider><MemoryRouter initialEntries={['/unknown']}><App /></MemoryRouter></HelmetProvider>);
    expect(screen.getByRole('link', { name: /privacy & advertising/i })).toBeInTheDocument();
});
