import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { Main } from "../components/Main";
import ErrorBoundary from "../components/ErrorBoundary";
import { BASE_URL } from "../constants";

beforeEach(() => {
    localStorage.clear();
});

describe('Rendering Tests', () => {
    test('Saves search term to localStorage when search button is clicked', () => {
        render(<Main />);
        const input = screen.getByPlaceholderText(/Enter text/i);
        fireEvent.change(input, {target: { value: 'rick' } });
        const button = screen.getByRole('button', { name: /Search/i });
        fireEvent.click(button);
        expect(localStorage.getItem('searchParams')).toBe('rick');
    });

    test('Shows loading state while fetching data', async () => {
        render(<Main />);
        const input = screen.getByPlaceholderText(/Enter text/i);
        fireEvent.change(input, {target: { value: 'rick' } });
        const button = screen.getByRole('button', { name: /Search/i });
        fireEvent.click(button);
        expect(screen.getByAltText('loader')).toBeInTheDocument();
        await waitFor(() => expect(screen.queryByAltText('loader')).not.toBeInTheDocument());
        expect(screen.getAllByRole('heading', { level: 3 })[0]).toBeInTheDocument();
    });
});

describe('Error Button Tests', () => {
    test('Throws error when test button is clicked', () => {
        render(<Main />);
        const button = screen.getByRole('button', { name: /Error simulation/i });
        expect(() => fireEvent.click(button)).toThrow('Simulate error');
    });

    test('Triggers error boundary fallback UI', () => {
        render(<ErrorBoundary>
            <Main />
        </ErrorBoundary>)
        const button = screen.getByRole('button', { name: /Error simulation/i });
        fireEvent.click(button);
        expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();
        expect(screen.getByText(/Try again later/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Return' })).toBeInTheDocument();
    });
});

describe('Integration tests', () => {
    test('Makes initial API call on component mount', async () => {
        const fetchSpy = vi.spyOn(globalThis, 'fetch');
        render(<Main />);
        await waitFor(() => {
          expect(fetchSpy).toHaveBeenCalledWith(BASE_URL)
        })
        expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
        fetchSpy.mockRestore();
    });
});