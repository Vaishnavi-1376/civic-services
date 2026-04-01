import { useState } from 'react';
import { loginUser, registerUser } from './services/api';

function App() {
  const [page, setPage] = useState('login');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [token, setToken] = useState('');
  const [userRole, setUserRole] = useState('');

  const handleLogin = async (event) => {
    event.preventDefault();
    try {
      const result = await loginUser({ email, password });
      setToken(result.token);
      setUserRole(result.role);
      setMessage(result.message || 'Login successful');
    } catch (error) {
      setMessage(error.message || 'Unable to login.');
    }
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    try {
      const result = await registerUser({ email, password, name });
      setToken(result.token);
      setUserRole(result.role);
      setMessage(result.message || 'Registration successful');
    } catch (error) {
      setMessage(error.message || 'Unable to register.');
    }
  };

  const handleLogout = () => {
    setToken('');
    setEmail('');
    setPassword('');
    setName('');
    setUserRole('');
    setMessage('Logged out successfully.');
    setPage('login');
  };

  if (token) {
    return (
      <div className="app-container">
        <header>
          <h1>Urban Civic Services</h1>
        </header>
        <main>
          <div className="card">
            <h2>Welcome</h2>
            <p>{message}</p>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Role:</strong> {userRole || 'Citizen'}</p>
            <button onClick={handleLogout}>Logout</button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header>
        <h1>Urban Civic Services</h1>
      </header>
      <main>
        <div className="page-toggle">
          <button className={page === 'login' ? 'active' : ''} onClick={() => setPage('login')}>Login</button>
          <button className={page === 'register' ? 'active' : ''} onClick={() => setPage('register')}>Register</button>
        </div>

        <div className="card">
          {page === 'login' ? (
            <form onSubmit={handleLogin}>
              <h2>Login</h2>
              <label>Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} required />
              <label>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <button type="submit">Login</button>
            </form>
          ) : (
            <form onSubmit={handleRegister}>
              <h2>Register</h2>
              <label>Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required />
              <label>Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} required />
              <label>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <button type="submit">Register</button>
            </form>
          )}
          <p className="message">{message}</p>
        </div>
      </main>
    </div>
  );
}

export default App;
