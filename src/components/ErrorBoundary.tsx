import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

type ErrorProps = {
  children?: React.ReactNode;
}

class ErrorBoundary extends React.Component<ErrorProps> {
  state = {
    hasError: false,
    error: null
  };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.log('Error:', error);
    console.log('Error info:', errorInfo);
  }

  handleReturn = () => {
    this.setState({ hasError: false, error: null });
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return <>
        <Header />
        <div className='flex flex-col items-center justify-center'>
          <h1>Something went wrong</h1>
          <span className='my-10'>Try again later</span>
          <button onClick={this.handleReturn}>Return</button>
        </div>
        <Footer />
      </>
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
