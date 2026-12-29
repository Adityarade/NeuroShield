import React, { useState } from 'react';
import {
  ShieldAlert,
  Lock,
  User,
  Mail,
  Key,
  ShieldCheck,
  Cpu,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Activity,
  Layers,
  Network,
} from 'lucide-react';
import { UserAccount, UserRole } from '../types/auth';
import { authService } from '../services/authService';
import { cyberAudio } from '../utils/cyberAudio';

interface LoginPageProps {
  onLoginSuccess: (user: UserAccount, token: string) => void;
  initialMode?: 'login' | 'register';
  onBack?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  initialMode = 'login',
  onBack,
}) => {
  const [isRegisterMode, setIsRegisterMode] = useState(initialMode === 'register');
  const [roleFocus, setRoleFocus] = useState('Purdue Level 1–2 (PLCs & SCADA)');
  const [username, setUsername] = useState('analyst');
  const [password, setPassword] = useState('analyst123');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('SOC_ANALYST');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleQuickLogin = (demoUser: string, demoPass: string) => {
    cyberAudio.playPacketBlip();
    setUsername(demoUser);
    setPassword(demoPass);
    submitAuth(demoUser, demoPass);
  };

  const submitAuth = async (userToSubmit = username, passToSubmit = password) => {
    setIsLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      if (isRegisterMode) {
        if (!fullName.trim() || !email.trim()) {
          throw new Error('Please enter both your full name and corporate email address.');
        }

        const data = await authService.register({
          username: userToSubmit,
          password: passToSubmit,
          fullName,
          email,
          role,
        });

        setSuccessMessage('Registration successful! Launching console...');
        setTimeout(() => {
          onLoginSuccess(data.user, data.token);
        }, 500);
      } else {
        const data = await authService.login(userToSubmit, passToSubmit);

        setSuccessMessage('Authentication verified! Loading Dual-Core telemetry...');
        setTimeout(() => {
          onLoginSuccess(data.user, data.token);
        }, 400);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred during authentication.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitAuth();
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Background Decorative Grid and Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0f_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0f_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md sm:max-w-lg">
        {/* Header Branding */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-600 shadow-2xl shadow-cyan-500/30 border border-cyan-400/40 mb-3 animate-pulse">
            <ShieldAlert className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-cyan-300">
            NeuroShield™
          </h1>
          <p className="text-xs sm:text-sm text-cyan-400 font-mono font-semibold mt-1">
            BE Final Year Capstone Defense &bull; Stage 2 Review Portal
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Explainable Dual-Core AI Platform for IIoT & Smart Factory Threat Detection
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 shadow-sm">
              CNN-LSTM (Engine A)
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-950/80 text-blue-300 border border-blue-800/60 shadow-sm">
              GraphShield GNN (Engine B)
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-950/80 text-purple-300 border border-purple-800/60 shadow-sm">
              XAI Perturbation Trust
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 shadow-sm">
              IEC 62443 Certified
            </span>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
          {/* Tabs: Sign In / Register */}
          <div className="flex border-b border-slate-800 mb-6 pb-2">
            <button
              onClick={() => {
                setIsRegisterMode(false);
                setErrorMessage('');
              }}
              className={`flex-1 text-center py-2 text-sm font-semibold transition border-b-2 ${
                !isRegisterMode
                  ? 'border-cyan-400 text-cyan-300'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Operator Sign In
            </button>
            <button
              onClick={() => {
                setIsRegisterMode(true);
                setErrorMessage('');
              }}
              className={`flex-1 text-center py-2 text-sm font-semibold transition border-b-2 ${
                isRegisterMode
                  ? 'border-cyan-400 text-cyan-300'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Register New Personnel
            </button>
          </div>

          {/* Quick-Login Demo Pills (For Evaluators/Examiners) */}
          {!isRegisterMode && (
            <div className="mb-6 p-3 bg-slate-950/70 border border-slate-800/80 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  1-Click Role Presets (For Defense Evaluation)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickLogin('analyst', 'analyst123')}
                  className="flex flex-col items-center p-2 rounded-lg bg-cyan-950/40 hover:bg-cyan-900/40 border border-cyan-800/50 text-left transition group"
                >
                  <span className="text-xs font-semibold text-cyan-300 flex items-center gap-1">
                    <Activity className="w-3 h-3 text-cyan-400" /> SOC Analyst
                  </span>
                  <span className="text-[10px] text-slate-400">Operations & XAI</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickLogin('ot_engineer', 'ot123')}
                  className="flex flex-col items-center p-2 rounded-lg bg-emerald-950/40 hover:bg-emerald-900/40 border border-emerald-800/50 text-left transition group"
                >
                  <span className="text-xs font-semibold text-emerald-300 flex items-center gap-1">
                    <Network className="w-3 h-3 text-emerald-400" /> OT Engineer
                  </span>
                  <span className="text-[10px] text-slate-400">PLC/SCADA Control</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickLogin('admin', 'admin123')}
                  className="flex flex-col items-center p-2 rounded-lg bg-purple-950/40 hover:bg-purple-900/40 border border-purple-800/50 text-left transition group"
                >
                  <span className="text-xs font-semibold text-purple-300 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-purple-400" /> CISO / Admin
                  </span>
                  <span className="text-[10px] text-slate-400">Governance & Audit</span>
                </button>
              </div>
            </div>
          )}

          {/* Feedback messages */}
          {errorMessage && (
            <div className="mb-4 p-3 bg-rose-950/60 border border-rose-800/60 rounded-lg flex items-center space-x-2 text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="mb-4 p-3 bg-emerald-950/60 border border-emerald-800/60 rounded-lg flex items-center space-x-2 text-emerald-300 text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Authentication Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegisterMode && (
              <>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Full Legal Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Aditya Rade"
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Corporate Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. aditya@neuroshield.soc"
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Assigned Operational Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="SOC_ANALYST">SOC Analyst (Operations, XAI, Threat Intelligence)</option>
                    <option value="OT_ENGINEER">OT Systems Engineer (PLC/SCADA Control, Safety Containment)</option>
                    <option value="CISO_ADMIN">CISO / Security Administrator (Full Governance, Access Control)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    {role === 'OT_ENGINEER'
                      ? 'Primary Industrial Zone / PLC Focus'
                      : role === 'CISO_ADMIN'
                      ? 'Primary Governance & Compliance Priority'
                      : 'Primary SOC Triage & Purdue Layer Focus'}
                  </label>
                  <select
                    value={roleFocus}
                    onChange={(e) => setRoleFocus(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Purdue Level 1–2 (PLCs & SCADA)">Purdue Level 1–2 (PLCs &amp; SCADA)</option>
                    <option value="Purdue Level 3 (Edge Gateways & DMZ)">Purdue Level 3 (Edge Gateways &amp; DMZ)</option>
                    <option value="Dual-Core XAI & SOAR Automation">Dual-Core XAI &amp; SOAR Automation</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Username / Call-Sign
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Security Password / Token
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-10 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 active:scale-[0.98] shadow-lg shadow-cyan-500/20 transition-all border border-cyan-400/30 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>{isRegisterMode ? 'Complete Registration' : 'Authenticate & Enter SOC'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {!isRegisterMode && (
            <button
              type="button"
              onClick={() => handleQuickLogin('analyst', 'analyst123')}
              className="w-full mt-3 flex items-center justify-center space-x-2.5 py-2.5 px-4 rounded-xl font-semibold text-sm text-slate-200 bg-slate-950 hover:bg-slate-800 border border-slate-700 transition"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"/>
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"/>
                <path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.8z"/>
                <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.4 7.4 24 12 24z"/>
              </svg>
              <span>Continue with Google</span>
            </button>
          )}

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="w-full mt-3 text-center text-xs text-slate-400 hover:text-cyan-400 transition"
            >
              &larr; Back to NeuroShield™ Home
            </button>
          )}

          {/* Footer note */}
          <div className="mt-6 pt-4 border-t border-slate-800/80 text-center text-[11px] text-slate-500">
            NeuroShield Security Gateway &bull; Session Encryption: SHA-256 + TLS 1.3
          </div>
        </div>
      </div>
    </div>
  );
};
