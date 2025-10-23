import React from 'react';
import './App.css';
import { Header } from './components/Header';
import { Main } from './components/Main';
import { Footer } from './components/Footer';

export class App extends React.Component {
  state = { hasError: false };

  render(): React.ReactNode {
    if (this.state.hasError) {
      throw new Error('Simulate error');
    }
    return (
      <>
        <Header />
        <Main />
        <Footer />
      </>
    );
  }
}

export default App;
