import React from "react";
import { CardList } from "./CardList";
import type { Character } from "./Card";

type ResultsProps = {
    items: Character[]
}

export class Results extends React.Component<ResultsProps> {


    render(): React.ReactNode {
        return (
            <div className="results">
                <CardList items={this.props.items}/>
            </div>
        )
    }
}