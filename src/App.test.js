// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CoderSphereAI title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CoderSphereAI/i);
    expect(titleElement).toBeInTheDocument();
});
