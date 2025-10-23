import React from 'react';
import { Results } from './Results';
import { Search } from './Search';
import { BASE_URL } from '../constants';
import { Loader } from './Loader';

export class Main extends React.Component {
  state = {
    items: [],
    isLoading: false,
    hasError: false,
  };

  response: Response | undefined;

  handleSearch = async (searchTerm: string) => {
    try {
      this.setState({ isLoading: true });
      if (searchTerm === '') {
        this.response = await fetch(BASE_URL);
      } else {
        this.response = await fetch(`${BASE_URL}/?name=${searchTerm}`);
      }
      const data = await this.response.json();

      this.setState({
        items: data.results,
        isLoading: false,
      });
    } catch (error) {
      console.log('API ERROR:', error);
      console.log('no results');

    }
  };

  componentDidMount(): void {
    const term = localStorage.getItem('searchParams');
    if (term) this.handleSearch(term);
    else this.handleSearch('');
  }

  handleError = () => {
    this.setState({ hasError: true });
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      throw new Error('Simulate error');
    }
    return (
      <main className='flex flex-col justify-between items-center'>
        <Search onSearch={this.handleSearch} />
        {this.state.isLoading ? (
          <Loader />
        ) : (
          <Results items={this.state.items} />
        )}
        <button className="w-[10rem] m-5" onClick={this.handleError}>Error simulation</button>
      </main>
    );
  }
}
