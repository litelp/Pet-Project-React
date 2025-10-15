import React from "react";

export type Character = {
    name: string;
    status: string;
    species: string;
    type: string;
    location: string;
    image: string;
}

type CardProps = {
    character: Character;
}

export class Card extends React.Component<CardProps> {
    render(): React.ReactNode {
        return <div className="card-item">{this.props.character.name}</div>
    }
}