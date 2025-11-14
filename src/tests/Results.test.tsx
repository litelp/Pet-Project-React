import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Results } from "../components/Results";
import type { Character } from "../components/Card";

describe('Rendering tests', () => {
    test('Renders "No results" when items is falsy', () => {
        render(<Results items={null as unknown as Character[]} />);
        expect(screen.getByText(/No results/i)).toBeInTheDocument();
    });
});