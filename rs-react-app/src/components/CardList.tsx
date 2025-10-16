import { Component, type ReactNode } from "react";
import { Card, type Character } from "./Card";

type CardListProps = {
    items: Character[];
}

export class CardList extends Component<CardListProps> {
    render(): ReactNode {
        return (
           <div className="flex flex-wrap justify-center gap-10">
                {this.props.items.map((item) => <Card character={item} key={item.name}/>)}
          </div>
        )
    }
}