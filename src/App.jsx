import { NotesProvider } from './NotesContext';
import Dashboard from './Dashboard';
import './App.css';

function App() {
  return (
    <NotesProvider>
      <Dashboard />
    </NotesProvider>
  );
}

export default App;
