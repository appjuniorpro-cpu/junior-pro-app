import React, { useState, useEffect } from 'react';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { Navigation } from './components/Navigation';
import { ToolView } from './components/ToolView';
import { UserRole, ToolCardData } from './types';

type AppView = 'splash' | 'auth' | 'app';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('splash');
  const [userRole, setUserRole] = useState<UserRole>(UserRole.PLAYER);
  const [currentTab, setCurrentTab] = useState('home');
  const [activeTool, setActiveTool] = useState<ToolCardData | null>(null);

  // Simulate Splash Screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setView('auth');
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setView('app');
  };

  const handleSkipAuth = () => {
    setUserRole(UserRole.PLAYER); // Default to player for guest
    setView('app');
  };

  const handleToolSelect = (tool: ToolCardData) => {
    setActiveTool(tool);
  };

  const handleBackToDashboard = () => {
    setActiveTool(null);
  };

  if (view === 'splash') {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center animate-pulse">
          <div className="w-24 h-24 bg-gradient-to-tr from-green-400 to-blue-500 rounded-3xl mx-auto flex items-center justify-center shadow-2xl shadow-blue-500/30 mb-6">
            <span className="text-white font-bold text-4xl">JP</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-widest">JuniorPro</h1>
        </div>
      </div>
    );
  }

  if (view === 'auth') {
    return <Auth onLogin={handleLogin} onSkip={handleSkipAuth} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-white selection:bg-green-500 selection:text-white">
      {/* 
        Main content area
      */}
      <main className="min-h-screen relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="fixed top-0 left-0 w-full h-[500px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none transform -translate-y-1/2 z-0"></div>
        
        <div className="relative z-10">
            {activeTool ? (
                // Full page tool view
                <ToolView tool={activeTool} onBack={handleBackToDashboard} />
            ) : (
                // Tab views
                <>
                    {currentTab === 'home' && (
                        <Dashboard userRole={userRole} onToolSelect={handleToolSelect} />
                    )}
                    
                    {currentTab !== 'home' && (
                        <div className="flex flex-col items-center justify-center h-screen p-6 text-center animate-fade-in">
                            <h2 className="text-2xl font-bold text-gray-200 mb-2">Work In Progress</h2>
                            <p className="text-gray-500">Modul {currentTab} je trenutno u izradi.</p>
                            <button 
                                onClick={() => setCurrentTab('home')}
                                className="mt-6 px-6 py-3 bg-white/10 rounded-full text-sm font-medium hover:bg-white/20 transition-colors border border-white/5"
                            >
                                Povratak na Home
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
      </main>

      {/* Navigation only shows if we are NOT in a tool view */}
      {!activeTool && (
        <Navigation currentTab={currentTab} onTabChange={setCurrentTab} />
      )}
    </div>
  );
};

export default App;