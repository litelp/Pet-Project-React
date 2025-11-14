import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import ErrorBoundary from "../components/ErrorBoundary";

const ErrorComponent = () => {
    throw new Error('Test Error Boundary');
}

const NormalComponent = () => <div>Normal component</div>

describe('Error Catching Tests', () => {
    test('Displays fallback UI when error occurs', () => {
        render(<ErrorBoundary>
                <ErrorComponent />
            </ErrorBoundary>);

        expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();
        expect(screen.getByText(/Try again later/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Return' })).toBeInTheDocument();
    });

    test('Logs error to console', () => {
        const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
        render(<ErrorBoundary>
                <ErrorComponent />
            </ErrorBoundary>);

        expect(consoleSpy).toHaveBeenCalled();
        expect(consoleSpy).toHaveBeenCalledWith(expect.stringMatching(/Error:/i), expect.any(Error));
        expect(consoleSpy).toHaveBeenCalledWith(expect.stringMatching(/Error info:/i), expect.any(Object));
        consoleSpy.mockRestore();
    });

    test('Return button resets eror state and renders children again', () => {
        render(<ErrorBoundary>
                <ErrorComponent />
            </ErrorBoundary>);
        const button = screen.getByRole('button', { name: 'Return' });
        fireEvent.click(button);
        render(<ErrorBoundary>
                <NormalComponent />
            </ErrorBoundary>);
        expect(screen.getByText('Normal component')).toBeInTheDocument();
    });
});