import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Loader } from "../components/Loader";

describe('Rendering Tests', () => {
    test('Renders loading indicator (spinner, skeleton, etc.)', () => {
        render(<Loader />)
        expect(screen.getByAltText('loader')).toBeInTheDocument();
    });


});