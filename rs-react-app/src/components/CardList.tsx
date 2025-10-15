import { Component, type ReactNode } from "react";
import { Card, type Character } from "./Card";

type CardListProps = {
    items: Character[];
}

export class CardList extends Component<CardListProps> {
    render(): ReactNode {
        return (
           <div>
                {this.props.items.map((item) => <Card character={item}/>)}
          </div>
        )
    }
}