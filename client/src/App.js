import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './components/Login';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import EmployeeDetails from './components/EmployeeDetails';
import PrivateRoute from './components/PrivateRoute';
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <AuthProvider>
      <Router>
        <nav className="navbar navbar-expand-lg navbar-light bg-light p-2">
          <div className="container">
            <Link className="navbar-brand" to="/">Employee CRUD</Link>
            <div>
              <Link className="btn btn-sm btn-outline-primary me-2" to="/employees">Employees</Link>
            </div>
          </div>
        </nav>

        <div className="container mt-4">
          <Routes>
            <Route path="/login" element={<Login/>} />
            <Route path="/" element={<PrivateRoute><EmployeeList /></PrivateRoute>} />
            <Route path="/employees" element={<PrivateRoute><EmployeeList /></PrivateRoute>} />
            <Route path="/employees/new" element={<PrivateRoute><EmployeeForm /></PrivateRoute>} />
            <Route path="/employees/:id/edit" element={<PrivateRoute><EmployeeForm /></PrivateRoute>} />
            <Route path="/employees/:id" element={<PrivateRoute><EmployeeDetails /></PrivateRoute>} />
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
