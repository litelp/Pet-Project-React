import React from "react";

type SearchProps = {
    onSearch: (searchParams: string) => void;
}

type SearchState = {
    inputValue: string;
}

export class Search extends React.Component<SearchProps, SearchState> {
    state = { inputValue: '' };

    handleInputChange = (event) => {
        this.setState({
            inputValue: event.target.value
        });
    }

    handleClick = () => {
        this.props.onSearch(this.state.inputValue);
        localStorage.setItem('searchParams', this.state.inputValue);
    };

    handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            this.handleClick();
        }
    }

    render(): React.ReactNode {
        return (
            <div>
                <input type="text" className="w-[70%] h-11 m-5 border-2 rounded-lg" value={this.state.inputValue} onChange={this.handleInputChange} onKeyDown={this.handleKeyDown} placeholder="Enter text"/>
                <button onClick={this.handleClick}>Search</button>
            </div>
        )
    }
}