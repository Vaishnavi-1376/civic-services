import { useEffect, useState } from 'react';
import { loginUser, registerUser } from './services/api';

function App() {
  const [page, setPage] = useState('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [message, setMessage] = useState('');
  const [token, setToken] = useState('');
  const [userRole, setUserRole] = useState('Citizen');
  const [userName, setUserName] = useState('');

  const clearMessages = () => {
    setMessage('');
  };

  const resetRegisterForm = () => {
    setRegName('');
    setRegEmail('');
    setRegPassword('');
  };

  useEffect(() => {
    const saved = localStorage.getItem('civicAuth');
    if (saved) {
      const auth = JSON.parse(saved);
      setToken(auth.token || '');
      setLoginEmail(auth.email || '');
      setUserName(auth.name || '');
      setUserRole(auth.role || 'Citizen');
    }
  }, []);

  const saveAuthState = (auth) => {
    localStorage.setItem('civicAuth', JSON.stringify(auth));
  };

  const clearAuthState = () => {
    localStorage.removeItem('civicAuth');
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      const result = await loginUser({ email: loginEmail, password: loginPassword });
      setToken(result.token);
      setUserRole(result.role || 'Citizen');
      setUserName(result.name || result.email);
      setMessage(result.message || 'Login successful. Welcome back!');
      saveAuthState({
        token: result.token,
        email: result.email,
        name: result.name,
        role: result.role || 'Citizen',
      });
    } catch (error) {
      setMessage(error.message || 'Invalid credentials, please try again.');
    }
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      const result = await registerUser({ name: regName, email: regEmail, password: regPassword });
      setMessage(result.message || 'Registration complete. Please login to continue.');
      setLoginEmail(regEmail);
      setLoginPassword('');
      setPage('login');
      resetRegisterForm();
    } catch (error) {
      setMessage(error.message || 'Unable to register.');
    }
  };

  const handleLogout = () => {
    setToken('');
    setLoginEmail('');
    setLoginPassword('');
    setUserRole('Citizen');
    setUserName('');
    setMessage('You have logged out successfully.');
    setPage('login');
    clearAuthState();
  };

  if (token) {
    return (
      <div className="app-container logged-in">
        <nav className="navbar">
          <div className="navbar-brand">Urban Civic Services</div>
          <div className="navbar-links">
            <button className="nav-item active">Dashboard</button>
            <button className="nav-item">Requests</button>
            <button className="nav-item">Support</button>
          </div>
          <button className="logout-button" onClick={handleLogout}>Logout</button>
        </nav>

        <main className="dashboard-shell">
          <section className="hero-panel">
            <p className="eyebrow">Citizen Portal</p>
            <h1>Welcome back, {userName}</h1>
            <div className="hero-meta">
              <span>{userRole}</span>
              <span>{loginEmail}</span>
            </div>
          </section>

          <section className="overview-card">
            <div className="overview-item">
              <h2>Fast request tracking</h2>
              <p>Monitor the progress of your civic issues from submission to closure.</p>
            </div>
            <div className="overview-item">
              <h2>Secure access</h2>
              <p>Login only after registration. Unregistered users cannot access the portal.</p>
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="page-shell">
        <header className="page-header">
          <div className="header-brand">
            <div className="brand-mark">U</div>
            <div>
              <h1>Urban Civic Services</h1>
              <p>Report civic issues, track progress, and stay connected with city departments through one bright, secure platform.</p>
            </div>
          </div>

          <div className="page-toggle">
            <button
              type="button"
              className={page === 'login' ? 'active' : ''}
              onClick={() => {
                setPage('login');
                clearMessages();
              }}
            >
              Login
            </button>
            <button
              type="button"
              className={page === 'register' ? 'active' : ''}
              onClick={() => {
                setPage('register');
                clearMessages();
              }}
            >
              Register
            </button>
          </div>
        </header>

        <section className="form-panel">
          <div className="card form-card">
            {page === 'login' ? (
              <form onSubmit={handleLogin}>
                <h2>Login</h2>
                <label>Email address</label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
                <label>Password</label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
                <button type="submit">Login</button>
              </form>
            ) : (
              <form onSubmit={handleRegister}>
                <h2>Register</h2>
                <label>Full name</label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="John Doe"
                  required
                />
                <label>Email address</label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
                <label>Password</label>
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Create a password"
                  required
                />
                <button type="submit">Register</button>
              </form>
            )}
            {message && <p className="message">{message}</p>}
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
