import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);
const TOKEN_KEY = 'shoplite_token';
const LOCAL_USERS_KEY = 'kova_local_users_v1';
const LOCAL_SESSION_KEY = 'kova_local_session_v1';

const isOfflineOrServerError = (err) => {
  if (!err?.response) return true;
  return err.response.status >= 500;
};

const readLocalUsers = () => {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeLocalUsers = (users) => {
  try {
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore storage errors
  }
};

const readLocalSession = () => {
  try {
    const raw = localStorage.getItem(LOCAL_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const writeLocalSession = (user) => {
  try {
    if (user) localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(user));
    else localStorage.removeItem(LOCAL_SESSION_KEY);
  } catch {
    // ignore storage errors
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readLocalSession());
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [loading, setLoading] = useState(
    Boolean(localStorage.getItem(TOKEN_KEY)) && !readLocalSession()
  );

  useEffect(() => {
    const loadUser = async () => {
      if (!token) {
        const localUser = readLocalSession();
        if (localUser) setUser(localUser);
        setLoading(false);
        return;
      }
      if (token.startsWith('local-')) {
        setUser(readLocalSession());
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get('/auth/me');
        setUser(data.user);
        writeLocalSession(null);
      } catch (err) {
        if (!isOfflineOrServerError(err)) {
          localStorage.removeItem(TOKEN_KEY);
          setToken(null);
          setUser(null);
        }
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, [token]);

  const login = async (email, password) => {
    const normalizedEmail = String(email || '').trim().toLowerCase();

    try {
      const { data } = await api.post('/auth/login', {
        email: normalizedEmail,
        password,
      });
      localStorage.setItem(TOKEN_KEY, data.token);
      writeLocalSession(null);
      setToken(data.token);
      setUser(data.user);
      return data.user;
    } catch (err) {
      if (!isOfflineOrServerError(err)) throw err;

      // Smart local fallback when backend/MongoDB is offline
      const users = readLocalUsers();
      const found = users.find((u) => u.email === normalizedEmail);
      if (!found || found.password !== password) {
        const authErr = new Error('Invalid email or password.');
        authErr.response = {
          data: { message: 'Invalid email or password. Please try again.' },
        };
        throw authErr;
      }
      const safeUser = {
        _id: found._id,
        name: found.name,
        email: found.email,
        role: found.role || 'user',
      };
      const localToken = `local-${found._id}`;
      localStorage.setItem(TOKEN_KEY, localToken);
      writeLocalSession(safeUser);
      setToken(localToken);
      setUser(safeUser);
      return safeUser;
    }
  };

  const register = async (name, email, password) => {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const cleanName = String(name || '').trim();

    try {
      const { data } = await api.post('/auth/register', {
        name: cleanName,
        email: normalizedEmail,
        password,
      });
      localStorage.setItem(TOKEN_KEY, data.token);
      writeLocalSession(null);
      setToken(data.token);
      setUser(data.user);
      return data.user;
    } catch (err) {
      if (!isOfflineOrServerError(err)) throw err;

      // Smart local fallback when backend/MongoDB is offline
      const users = readLocalUsers();
      if (users.some((u) => u.email === normalizedEmail)) {
        const dupErr = new Error('Email already registered.');
        dupErr.response = {
          data: { message: 'An account with this email already exists.' },
        };
        throw dupErr;
      }
      const newUser = {
        _id: `local-user-${Date.now()}`,
        name: cleanName,
        email: normalizedEmail,
        password,
        role: 'user',
      };
      writeLocalUsers([...users, newUser]);

      const safeUser = {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      };
      const localToken = `local-${newUser._id}`;
      localStorage.setItem(TOKEN_KEY, localToken);
      writeLocalSession(safeUser);
      setToken(localToken);
      setUser(safeUser);
      return safeUser;
    }
  };

  const logout = async () => {
    if (token && !token.startsWith('local-')) {
      try {
        await api.post('/auth/logout');
      } catch {
        // Ignore network errors on logout
      }
    }
    localStorage.removeItem(TOKEN_KEY);
    writeLocalSession(null);
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
