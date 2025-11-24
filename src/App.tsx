import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import DepartmentWorkspace from './pages/DepartmentWorkspace';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/workspace/:department"
          element={
            <ProtectedRoute>
              <DepartmentWorkspace />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

