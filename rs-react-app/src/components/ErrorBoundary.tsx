import React from "react";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
        console.log('Error:',error);
        console.log('Error info:',errorInfo);
    }

    render(): React.ReactNode {
        if (this.state.hasError) {
            return <h1>Something went wrong</h1>
        }

        return this.props.children;
    }
}

export default ErrorBoundary;