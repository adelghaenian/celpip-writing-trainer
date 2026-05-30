import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Practice from './pages/Practice';
import Dashboard from './pages/Dashboard';
import AttemptDetail from './pages/AttemptDetail';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/practice/:taskId/:promptId" element={<Practice />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/:attemptId" element={<AttemptDetail />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
