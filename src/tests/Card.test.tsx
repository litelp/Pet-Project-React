import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Card, type Character } from "../components/Card";

describe('Rendering Tests', () => {
    test('Displays item name and description correctly', () => {
        const mockItem: Character =
            {
                name: "Rick Sanchez",
                status: "Alive",
                species: "Human",
                type: "",
                location: { name: "Earth" },
                image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
              }
        render(<Card character={mockItem} key={0} />)
        expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
        expect(screen.getAllByText('Location: Earth')[0]).toBeInTheDocument();
    });


});