import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { TasksPage } from './pages/TasksPage';
import './App.css';

export function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="navbar">
          <span className="brand">TS HTTP Server</span>
          <nav>
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/tasks">Tasks</NavLink>
          </nav>
        </header>

        <main className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tasks" element={<TasksPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
