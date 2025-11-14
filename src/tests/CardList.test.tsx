import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { CardList } from "../components/CardList";
import type { Character } from "../components/Card";

describe('Data Display Tests', () => {
    test('Correctly displays item names and descriptions', () => {
        const mockItems: Character[] = [
            {
                name: "Rick Sanchez",
                status: "Alive",
                species: "Human",
                type: "",
                location: { name: "Earth" },
                image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
              },
              {
                name: "Morty Smith",
                status: "Alive",
                species: "Human",
                type: "",
                location: { name: "Earth" },
                image: "https://rickandmortyapi.com/api/character/avatar/2.jpeg",
              },
        ]
        render(<CardList items={mockItems} />)
        expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
        expect(screen.getAllByText('Location: Earth')[0]).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Morty Smith' })).toBeInTheDocument();
        expect(screen.getAllByText('Location: Earth')[1]).toBeInTheDocument();
    });


});