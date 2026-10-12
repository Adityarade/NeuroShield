import React, { useState } from 'react';
import { Lock, User, Key, ShieldCheck, Settings, Users, Database } from 'lucide-react';

export const AdminPortalView: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate authentication
        if (username === 'admin' && password === 'admin') {
            setIsLoggedIn(true);
            setError('');
        } else {
            setError('Invalid credentials. Please try again.');
        }
    };

    if (isLoggedIn) {
        return (
            <div className="flex flex-col space-y-6 h-full p-4 fade-in">
                <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-emerald-900/50 rounded-lg text-emerald-400 border border-emerald-800/50">
                        <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-white">Admin Dashboard</h2>
                        <p className="text-sm text-slate-400">System configuration and access management</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-3 hover:border-cyan-700/50 transition-colors cursor-pointer group">
                        <div className="p-3 bg-slate-800 rounded-full group-hover:bg-cyan-900/40 text-slate-300 group-hover:text-cyan-400 transition-colors">
                            <Settings className="w-8 h-8" />
                        </div>
                        <h3 className="text-slate-200 font-semibold">System Settings</h3>
                        <p className="text-xs text-slate-500">Configure core engine parameters and inference thresholds.</p>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-3 hover:border-blue-700/50 transition-colors cursor-pointer group">
                        <div className="p-3 bg-slate-800 rounded-full group-hover:bg-blue-900/40 text-slate-300 group-hover:text-blue-400 transition-colors">
                            <Users className="w-8 h-8" />
                        </div>
                        <h3 className="text-slate-200 font-semibold">User Management</h3>
                        <p className="text-xs text-slate-500">Manage SOC analysts, assign roles, and audit access logs.</p>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-3 hover:border-purple-700/50 transition-colors cursor-pointer group">
                        <div className="p-3 bg-slate-800 rounded-full group-hover:bg-purple-900/40 text-slate-300 group-hover:text-purple-400 transition-colors">
                            <Database className="w-8 h-8" />
                        </div>
                        <h3 className="text-slate-200 font-semibold">Data Retention</h3>
                        <p className="text-xs text-slate-500">Manage packet capture storage lifecycle and archival policies.</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center h-[calc(100vh-140px)] w-full">
            <div className="w-full max-w-md bg-slate-900/80 border border-slate-800 p-8 rounded-2xl shadow-xl shadow-cyan-900/10 backdrop-blur-sm relative overflow-hidden">
                {/* Glow effect */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

                <div className="flex flex-col items-center justify-center space-y-3 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-xl flex items-center justify-center shadow-inner">
                        <Lock className="w-6 h-6 text-slate-300" />
                    </div>
                    <div className="text-center">
                        <h2 className="text-2xl font-bold tracking-tight text-white">Admin Portal</h2>
                        <p className="text-sm text-slate-400 mt-1">Authenticate to access system configurations</p>
                    </div>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                    {error && (
                        <div className="bg-rose-950/40 border border-rose-900/50 text-rose-400 px-4 py-3 rounded-lg text-sm text-center">
                            {error}
                        </div>
                    )}

                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest pl-1">Username</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <User className="h-4 w-4 text-slate-500" />
                            </div>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-slate-200 rounded-lg pl-10 pr-4 py-2.5 outline-none transition-all placeholder:text-slate-600 sm:text-sm"
                                placeholder="Enter username"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest pl-1">Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Key className="h-4 w-4 text-slate-500" />
                            </div>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-slate-200 rounded-lg pl-10 pr-4 py-2.5 outline-none transition-all placeholder:text-slate-600 sm:text-sm"
                                placeholder="Enter password"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="mt-2 w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold py-2.5 px-4 border border-cyan-400/30 rounded-lg shadow-lg shadow-cyan-500/20 transition-all active:scale-[0.98]"
                    >
                        <span>Secure Log In</span>
                        <Lock className="w-4 h-4 ml-2 opacity-80" />
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-[10px] text-slate-500">Hint: admin / admin</p>
                </div>
            </div>
        </div>
    );
};
