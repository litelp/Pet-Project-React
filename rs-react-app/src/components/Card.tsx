import React from "react";

export type Character = {
    name: string;
    status: string;
    species: string;
    type: string;
    location: {
        name: string;
    };
    image: string;
}

type CardProps = {
    character: Character;
}

export class Card extends React.Component<CardProps> {
    render(): React.ReactNode {
        return <div className="p-[10px] bg-[#9e9e9e17] rounded-lg shadow-xs shadow-[grey] cursor-pointer hover:shadow-lg">
            <img src={this.props.character.image} alt={this.props.character.name} />
            <h3 className="font-bold">{this.props.character.name}</h3>
            <span>Location: {this.props.character.location.name}</span>
            </div>
    }
}