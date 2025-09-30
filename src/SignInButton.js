import React, { useState } from 'react';
import bcrypt from 'bcryptjs';
import './SignInButton.scss';

const USERS_KEY = "habit-tracker-users";

function saveUser(username, passwordHash) {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
  users[username.toLowerCase()] = { username, passwordHash };
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getUser(username) {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
  return users[username.toLowerCase()];
}

function isStrongPassword(password) {
  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return regex.test(password);
}

const SignInButton = ({ onSignIn, currentUser, onSignOut }) => {
  const [showModal, setShowModal] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [err, setErr] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;

    const user = getUser(username);

    if (isSignup) {
      if (user) {
        setErr("Account with this username/email already exists.");
        return;
      }
      if (!isStrongPassword(password)) {
        setErr("Password must be at least 8 characters, with uppercase, lowercase, number, and special char.");
        return;
      }

      const passwordHash = await bcrypt.hash(password, 10);
      saveUser(username, passwordHash);

      onSignIn(username.trim());
      setShowModal(false);
      setUsername('');
      setPassword('');
      setErr('');
    } else {
      if (!user) {
        setErr("No account found with this username/email.");
        return;
      }
      const isMatch = await bcrypt.compare(password, user.passwordHash);
      if (!isMatch) {
        setErr("Incorrect password.");
        return;
      }

      onSignIn(username.trim());
      setShowModal(false);
      setUsername('');
      setPassword('');
      setErr('');
    }
  };

  return (
    <div className="sign-in-container">
      {!currentUser ? (
        <button className="sign-in-btn" onClick={() => { setShowModal(true); setIsSignup(false); }}>
          Sign In
        </button>
      ) : (
        <button className="sign-in-btn" onClick={onSignOut}>
          Sign Out ({currentUser})
        </button>
      )}
      {showModal && (
        <div className="sign-in-modal">
          <div className="modal-content">
            <h2>{isSignup ? "Create Account" : "Sign In"}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Username or Email"
                value={username}
                onChange={e => setUsername(e.target.value)}
                required
                autoFocus
              />

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "🙈 Hide" : "👁️ Show"}
                </button>
              </div>

              <button type="submit">{isSignup ? "Create Account" : "Sign In"}</button>
            </form>
            {err && <div className="sign-in-error">{err}</div>}
            <div className="sign-in-switch">
              {isSignup ? (
                <span>
                  Already have an account?{" "}
                  <button type="button" onClick={() => { setIsSignup(false); setErr(''); }}>
                    Sign In
                  </button>
                </span>
              ) : (
                <span>
                  Don&apos;t have an account?{" "}
                  <button type="button" onClick={() => { setIsSignup(true); setErr(''); }}>
                    Create Account
                  </button>
                </span>
              )}
            </div>
            <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignInButton;
