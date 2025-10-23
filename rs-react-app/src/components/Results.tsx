import React from 'react';
import { CardList } from './CardList';
import type { Character } from './Card';

type ResultsProps = {
  items: Character[];
};

export class Results extends React.Component<ResultsProps> {
  render(): React.ReactNode {
    return (
      <div className="results">
        {this.props.items ? <CardList items={this.props.items} /> : <span className='font-bold text-2xl'>No results</span>}
      </div>
    );
  }
}
