import React, { useState } from 'react';
import Login from './components/login';
import Register from './components/register';
import Dashboard from './components/dashboard';
import AddSession from './components/addsession';
import EditSession from './components/editsession';

function App() {
  const [page, setPage] = useState('login');

  return (
    <div>
      <h1>Smart Study Planner</h1>

      <nav>
        <button onClick={() => setPage('login')}>Login</button>
        <button onClick={() => setPage('register')}>Register</button>
        <button onClick={() => setPage('dashboard')}>Dashboard</button>
        <button onClick={() => setPage('add')}>Add Session</button>
        <button onClick={() => setPage('edit')}>Edit Session</button>
      </nav>

      <hr />

      {page === 'login' && <Login />}
      {page === 'register' && <Register />}
      {page === 'dashboard' && <Dashboard />}
      {page === 'add' && <AddSession />}
      {page === 'edit' && <EditSession />}
    </div>
  );
}

export default App;