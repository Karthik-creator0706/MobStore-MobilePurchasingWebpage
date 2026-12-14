import './App.css';
import Routering from '../src/App/Router/Routing.jsx';
import ErrorBoundary from './Component/ErrorPage/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
    <Routering />
    </ErrorBoundary>
  );
}

export default App;
