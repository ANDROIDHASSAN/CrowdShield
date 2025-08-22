import React, { Component, ErrorInfo, ReactNode } from 'react';
import { ShieldAlertIcon } from './icons/Icons';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      const isClerkError = this.state.error?.message.includes('Clerk');

      return (
        <div className="min-h-screen bg-brand-primary text-brand-text font-sans flex items-center justify-center p-4">
          <div className="bg-brand-secondary p-8 rounded-xl shadow-2xl border border-brand-red/50 max-w-2xl w-full mx-auto">
            <div className="flex flex-col items-center text-center">
              <ShieldAlertIcon className="h-16 w-16 text-brand-red mb-4" />
              <h1 className="text-3xl font-bold text-brand-red mb-2">
                {isClerkError ? 'Authentication System Error' : 'Application Error'}
              </h1>
              {isClerkError ? (
                <>
                  <p className="text-brand-light max-w-md mx-auto">
                    There was a problem initializing the authentication service. This is a common setup issue that can be resolved in your Clerk Dashboard.
                  </p>
                  <div className="text-left bg-brand-primary p-6 rounded-lg mt-6 w-full">
                    <h2 className="font-bold text-white text-lg mb-3">Developer Action Required</h2>
                    <ol className="list-decimal list-inside space-y-2 text-brand-light">
                      <li>
                        Go to your project on the <span className="font-semibold text-white">Clerk Dashboard</span>.
                      </li>
                      <li>
                        In the sidebar, navigate to <span className="font-semibold text-white">"APIs"</span>, then ensure you are on the <span className="font-semibold text-white">"Domains"</span> tab.
                      </li>
                      <li>
                        Ensure the current URL of this application is listed as an allowed origin. If not, add it.
                      </li>
                    </ol>
                     <a 
                        href="https://dashboard.clerk.com" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="mt-6 inline-block w-full text-center px-6 py-3 bg-brand-cyan text-brand-primary font-bold rounded-lg hover:bg-opacity-80 transition-all transform hover:scale-105"
                      >
                        Go to Clerk Dashboard
                      </a>
                  </div>
                </>
              ) : (
                <p className="text-brand-light">
                  An unexpected error occurred. Please try refreshing the page.
                </p>
              )}
              <details className="mt-6 w-full text-left text-xs bg-brand-primary p-2 rounded">
                <summary className="cursor-pointer font-mono text-brand-light">
                  Click to see technical error details
                </summary>
                <pre className="mt-2 p-2 whitespace-pre-wrap text-brand-red/80 break-all">
                  {this.state.error?.toString()}
                </pre>
              </details>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
