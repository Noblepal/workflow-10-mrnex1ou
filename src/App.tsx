import { Component } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { FeedbackProvider } from '@aime-platform/aime-feedback-module';
import { TodoApp } from './TodoApp';
import { ModelOverview } from './ModelOverview';

declare global {
  interface Window {
    __APP_ROUTES__: string[];
    __CAPTURE_MODE__: boolean;
  }
}

// Set synchronously so the capture tool sees it immediately
window.__APP_ROUTES__ = ['/', '/model-overview'];

class ErrorBoundary extends Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, _info: React.ErrorInfo) {
    console.warn('FeedbackProvider error boundary caught:', error.message);
  }
  render() {
    if (this.state.hasError) {
      return <>{this.props.children}</>;
    }
    return this.props.children;
  }
}

function AppShell() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<TodoApp />} />
        <Route path="/model-overview" element={<ModelOverview />} />
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">404</h1>
              <p className="text-gray-500 mb-4">Page not found</p>
              <Link to="/" className="text-blue-600 hover:underline">Back to Todos</Link>
            </div>
          </div>
        } />
      </Routes>
    </HashRouter>
  );
}

export default function App() {
  const content = <AppShell />;

  return (
    <ErrorBoundary>
      <FeedbackProvider
        projectId="6a58b824b755b2ac4b4e5eb6"
        projectsMsBaseUrl={import.meta.env.VITE_FEEDBACK_PROJECTS_MS_URL}
        projectsMsToken={import.meta.env.VITE_FEEDBACK_PROJECTS_MS_TOKEN}
        filesMsApiBaseUrl={import.meta.env.VITE_FEEDBACK_FILES_MS_URL}
        filesMsToken={import.meta.env.VITE_FEEDBACK_FILES_MS_TOKEN}
        teamsUrl={import.meta.env.VITE_PROJECT_TOOLS_URL}
        notifyUsers={import.meta.env.VITE_FEEDBACK_NOTIFY_USERS}
      >
        {content}
      </FeedbackProvider>
    </ErrorBoundary>
  );
}
