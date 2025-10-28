import React from 'react';

type SearchProps = {
  onSearch: (searchParams: string) => void;
};

export class Search extends React.Component<SearchProps> {
  state = { inputValue: '' };

  handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({
      inputValue: event.target.value,
    });
  };

  handleClick = () => {
    this.props.onSearch(this.state.inputValue.trim());
    localStorage.setItem('searchParams', this.state.inputValue);
  };

  handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      this.handleClick();
    }
  };

  render(): React.ReactNode {
    return (
      <div className='flex items-center w-[100%] justify-center'>
        <input
          type="text"
          className="w-[70%] h-11 m-5 border-2 rounded-lg"
          value={this.state.inputValue}
          onChange={this.handleInputChange}
          onKeyDown={this.handleKeyDown}
          placeholder="Enter text"
        />
        <button onClick={this.handleClick}>Search</button>
      </div>
    );
  }
}
