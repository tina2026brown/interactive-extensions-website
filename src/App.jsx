// imports route from the react-router, home from pages and app.CSS contents
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import './App.css';

function App() {
  // what App component renders
  return (
    // checks URL and renders the first route that matches
    <Routes>
      {/* URL is the root path, renders Home component */}
      <Route path="/" element={<Home />} />
    </Routes>
  );
}
// makes App the files default export
export default App;