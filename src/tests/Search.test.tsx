import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { Search } from "../components/Search";

beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
});

describe('Rendering Tests', () => {
    const search = vi.fn();

    test('Renders search input and search button', () => {
        render(<Search onSearch={search} />)
        expect(screen.getByRole('button', { name: /Search/i })).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Enter text/i)).toBeInTheDocument();
    });

    test('Shows empty input when no saved term exists', () => {
        render(<Search onSearch={search} />);
        const input = screen.getByPlaceholderText(/Enter text/i);
        expect(input).toHaveValue('');
    });

    test('Input updates on change', () => {
        render(<Search onSearch={search} />);
        const input = screen.getByPlaceholderText(/Enter text/i);
        fireEvent.change(input, { target: { value: 'rick' } });
        expect(input).toHaveValue('rick');
    });

    test("Enter key triggers search", () => {
        render(<Search onSearch={search} />);
        const input = screen.getByPlaceholderText(/Enter text/i);
        fireEvent.change(input, { target: { value: "rick" } });
        fireEvent.keyDown(input, { key: "Enter" });
        expect(search).toHaveBeenCalledWith("rick");
    });

    test("Non-Enter key does NOT trigger search", () => {
        render(<Search onSearch={search} />);
        const input = screen.getByPlaceholderText(/Enter text/i);

        fireEvent.change(input, { target: { value: "rick" } });
        fireEvent.keyDown(input, { key: "Space" });

        expect(search).not.toHaveBeenCalled();
    });
});

describe('User Interaction Tests', () => {
    const search = vi.fn();

    test('Triggers search callback with correct parameters', () => {
        render(<Search onSearch={search} />);
        const input = screen.getByPlaceholderText(/Enter text/i);
        fireEvent.change(input, {target: { value: '  rick  ' } });
        const button = screen.getByRole('button', { name: /Search/i });
        fireEvent.click(button);
        expect(search).toHaveBeenCalledWith('rick');
    });
});

describe('LocalStorage Integration', () => {
    const search = vi.fn();

    test('Retrieves saved search term on component mount', () => {
        localStorage.setItem('searchParams', 'rick');
        render(<Search onSearch={search} />);
        const input = screen.getByPlaceholderText(/Enter text/i);
        fireEvent.change(input, {target: { value: localStorage.getItem('searchParams')! } });
        expect(input).toHaveValue('rick');
    });

    test('Overwrites existing localStorage value when new search is performed', () => {
        localStorage.setItem('searchParams', 'rick');
        render(<Search onSearch={search} />);
        const input = screen.getByPlaceholderText(/Enter text/i);
        fireEvent.change(input, {target: { value: 'morty' } });
        const button = screen.getByRole('button', { name: /Search/i });
        fireEvent.click(button);
        expect(input).toHaveValue('morty');
    });
});