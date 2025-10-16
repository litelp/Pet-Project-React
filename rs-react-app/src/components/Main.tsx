import React from "react";
import { Results } from "./Results";
import { Search } from "./Search";
import { BASE_URL } from "../constants";
import { Loader } from "./Loader";

export class Main extends React.Component {
    state = {
        items: [],
        isLoading: false,
    }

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
            })
        } catch (error) {
            console.log('API ERROR:', error);
        }
    }

    componentDidMount(): void {
        const term = localStorage.getItem('searchParams');
        if (term) this.handleSearch(term);
        else this.handleSearch('');
    }

    render(): React.ReactNode {
        return (
            <main>
              <Search onSearch={this.handleSearch} />
              {this.state.isLoading ? <Loader /> : <Results items={this.state.items}/>}
              <button className="m-5">Error simulation</button>
            </main>
        )
    }
}