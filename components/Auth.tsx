import React, { useState } from 'react';
import { UserRole } from '../types';

interface AuthProps {
  onLogin: (role: UserRole) => void;
  onSkip: () => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin, onSkip }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.PLAYER);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth check
    onLogin(selectedRole);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[url('https://picsum.photos/1080/1920?blur=5')] bg-cover bg-center relative">
        <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" />
        
        <div className="relative z-10 w-full max-w-sm">
            <div className="text-center mb-10">
                <div className="w-16 h-16 bg-gradient-to-tr from-green-400 to-blue-500 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20">
                    <span className="text-white font-bold text-2xl">JP</span>
                </div>
                <h1 className="text-3xl font-extrabold text-white">Dobrodošli</h1>
                <p className="text-gray-400 mt-2">Prijavi se za nastavak</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
                {/* Role Selection */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                    {Object.values(UserRole).map((role) => (
                        <button
                            key={role}
                            type="button"
                            onClick={() => setSelectedRole(role)}
                            className={`p-2 text-sm rounded-lg border transition-all ${
                                selectedRole === role 
                                ? 'bg-white text-slate-900 border-white font-bold' 
                                : 'bg-transparent text-gray-400 border-white/20 hover:border-white/50'
                            }`}
                        >
                            {role}
                        </button>
                    ))}
                </div>

                <div className="space-y-4">
                    <input 
                        type="email" 
                        placeholder="Email adresa" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-green-400 transition-colors"
                    />
                    <input 
                        type="password" 
                        placeholder="Lozinka" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-green-400 transition-colors"
                    />
                </div>

                <button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 hover:scale-[1.02] transition-transform"
                >
                    Prijavi se
                </button>
            </form>

            <div className="mt-6 flex flex-col items-center gap-4">
                <div className="flex gap-4 w-full">
                    <button className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors">Google</button>
                    <button className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors">Facebook</button>
                </div>
                
                <button onClick={onSkip} className="text-gray-500 text-sm hover:text-white transition-colors">
                    Nastavi bez registracije
                </button>
            </div>
        </div>
    </div>
  );
};
