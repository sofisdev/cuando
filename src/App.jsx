import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Session from './pages/Session.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/s/:id" element={<Session />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
