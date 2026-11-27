import { UserAccount, UserRole, AuthResponse } from '../types/auth';

const STORAGE_KEY_USERS = 'neuroshield_registered_users';
const STORAGE_KEY_CURRENT_USER = 'neuroshield_user';
const STORAGE_KEY_TOKEN = 'neuroshield_token';

// Default pre-seeded system users for immediate demo and offline resilience
const DEFAULT_SYSTEM_USERS: (UserAccount & { password: string })[] = [
  {
    id: 'usr-analyst-01',
    username: 'analyst',
    password: 'analyst123',
    fullName: 'Vikram Joshi (Lead SOC Analyst)',
    email: 'v.joshi@neuroshield.soc',
    role: 'SOC_ANALYST',
    createdAt: '2026-01-15T09:00:00Z',
    lastLogin: '2026-11-28T01:00:00Z',
  },
  {
    id: 'usr-ot-02',
    username: 'ot_engineer',
    password: 'ot123',
    fullName: 'Elena Rostova (Senior ICS/SCADA Engineer)',
    email: 'e.rostova@smartfactory.ot',
    role: 'OT_ENGINEER',
    createdAt: '2026-02-01T10:30:00Z',
    lastLogin: '2026-11-28T01:10:00Z',
  },
  {
    id: 'usr-admin-00',
    username: 'admin',
    password: 'admin123',
    fullName: 'Dr. Aditya Rade (Chief Information Security Officer)',
    email: 'adityarade442@gmail.com',
    role: 'CISO_ADMIN',
    createdAt: '2026-01-01T08:00:00Z',
    lastLogin: '2026-11-28T01:20:00Z',
  },
];

function getStoredUsers(): (UserAccount & { password: string })[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USERS);
    if (!raw) return DEFAULT_SYSTEM_USERS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_SYSTEM_USERS;
  } catch {
    return DEFAULT_SYSTEM_USERS;
  }
}

function saveStoredUsers(users: (UserAccount & { password: string })[]) {
  try {
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
  } catch (e) {
    console.warn('LocalStorage save error:', e);
  }
}

export const authService = {
  async login(username: string, password: string): Promise<AuthResponse> {
    const trimmedUser = username.trim().toLowerCase();

    // 1. Attempt backend API first (when running on localhost with Express server)
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: trimmedUser, password }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await response.json();
        if (response.ok) {
          localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(data.user));
          localStorage.setItem(STORAGE_KEY_TOKEN, data.token);
          return data;
        } else if (response.status === 401 || response.status === 400) {
          throw new Error(data.error || 'Invalid credentials');
        }
      }
    } catch (networkErr: any) {
      if (networkErr.message && networkErr.message.includes('Invalid credentials')) {
        throw networkErr;
      }
      // If server returned HTML (e.g. 404 on Vercel) or server is unreachable, fall through to client store
    }

    // 2. Client-side resilience fallback (for Vercel / offline review presentations)
    const allUsers = getStoredUsers();
    const found = allUsers.find(
      (u) => u.username.toLowerCase() === trimmedUser && u.password === password
    );

    if (!found) {
      throw new Error('Invalid credentials. Please verify your username and password.');
    }

    found.lastLogin = new Date().toISOString();
    saveStoredUsers(allUsers);

    const { password: _, ...safeUser } = found;
    const token = 'nstok_' + Math.random().toString(36).substring(2) + Date.now().toString(36);

    localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(safeUser));
    localStorage.setItem(STORAGE_KEY_TOKEN, token);

    return {
      token,
      user: safeUser,
      message: `Authenticated successfully as ${safeUser.role}`,
    };
  },

  async register(params: {
    username: string;
    password: string;
    fullName: string;
    email: string;
    role: UserRole;
  }): Promise<AuthResponse> {
    const trimmedUser = params.username.trim().toLowerCase();

    // 1. Attempt backend API first
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...params,
          username: trimmedUser,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await response.json();
        if (response.ok) {
          localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(data.user));
          localStorage.setItem(STORAGE_KEY_TOKEN, data.token);
          return data;
        } else if (response.status === 409 || response.status === 400) {
          throw new Error(data.error || 'Registration failed');
        }
      }
    } catch (networkErr: any) {
      if (networkErr.message && (networkErr.message.includes('already registered') || networkErr.message.includes('Registration failed'))) {
        throw networkErr;
      }
      // If server returned HTML (e.g. 404 on Vercel) or server is offline, fall through to client store
    }

    // 2. Client-side resilience fallback (saves directly to localStorage for Vercel)
    const allUsers = getStoredUsers();
    if (allUsers.some((u) => u.username.toLowerCase() === trimmedUser)) {
      throw new Error(`Username '${trimmedUser}' is already registered. Please choose another username or sign in.`);
    }

    const newUser: UserAccount & { password: string } = {
      id: 'usr-' + Math.random().toString(36).substring(2, 9),
      username: trimmedUser,
      password: params.password,
      fullName: params.fullName.trim() || trimmedUser,
      email: params.email.trim(),
      role: params.role || 'SOC_ANALYST',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    };

    allUsers.push(newUser);
    saveStoredUsers(allUsers);

    const { password: _, ...safeUser } = newUser;
    const token = 'nstok_' + Math.random().toString(36).substring(2) + Date.now().toString(36);

    localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(safeUser));
    localStorage.setItem(STORAGE_KEY_TOKEN, token);

    return {
      token,
      user: safeUser,
      message: 'Personnel registered and authenticated successfully',
    };
  },

  async getUsers(): Promise<UserAccount[]> {
    try {
      const response = await fetch('/api/auth/users');
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('application/json')) {
        const data = await response.json();
        if (data.users && Array.isArray(data.users)) {
          return data.users;
        }
      }
    } catch {
      // Fallback
    }

    return getStoredUsers().map(({ password: _, ...safeUser }) => safeUser);
  },

  getCurrentUser(): UserAccount | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_CURRENT_USER);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  logout() {
    localStorage.removeItem(STORAGE_KEY_CURRENT_USER);
    localStorage.removeItem(STORAGE_KEY_TOKEN);
  },
};
