import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Code, Settings, Bell, Search, Menu, Zap, History } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Header = ({ toggleSidebar }) => {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b-0 border-white/5 rounded-none px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.5)]">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-400 hidden sm:block">
            Nexus AI
          </span>
        </div>
      </div>

      <div className="flex-1 max-w-xl px-8 hidden md:block">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary-400 transition-colors" />
          <input 
            type="text" 
            placeholder="Search resources, projects..." 
            className="w-full bg-surface/50 border border-border focus:border-primary-500/50 rounded-full pl-10 pr-4 py-2 text-sm text-slate-200 placeholder:text-slate-500 outline-none transition-all focus:bg-surface/80"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-white transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
        </button>
        <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 overflow-hidden cursor-pointer">
          <img src="https://ui-avatars.com/api/?name=Dev+User&background=0D8ABC&color=fff" alt="User" />
        </div>
      </div>
    </header>
  );
};

export const Sidebar = ({ isOpen, closeSidebar }) => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: <History className="w-5 h-5" />, label: 'Home' },
    { path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard' },
    { path: '/projects', icon: <Code className="w-5 h-5" />, label: 'Projects' },
    { path: '/settings', icon: <Settings className="w-5 h-5" />, label: 'Settings' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={closeSidebar}
        />
      )}
      
      <aside className={`fixed top-16 bottom-0 left-0 z-40 w-64 glass-panel border-t-0 border-l-0 rounded-none transform transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col p-4">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-3">
            Menu
          </div>
          <nav className="flex-1 space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => window.innerWidth < 1024 && closeSidebar()}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>
          
          <div className="p-4 mt-auto glass rounded-xl bg-gradient-to-b from-surface to-surface/40">
            <h4 className="text-sm font-medium text-slate-200 mb-1">Pro Plan</h4>
            <p className="text-xs text-slate-400 mb-3">Get access to advanced AI models.</p>
            <button className="w-full py-1.5 text-xs font-medium text-white bg-primary-600 hover:bg-primary-500 rounded-md transition-colors shadow-[0_0_10px_rgba(124,58,237,0.3)]">
              Upgrade
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar isOpen={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />
        <main className="flex-1 lg:ml-64 relative overflow-y-auto overflow-x-hidden">
          {/* Subtle background glow effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-hero-glow opacity-[0.03] blur-[100px] pointer-events-none" />
          
          <div className="p-6 md:p-8 relative z-10 min-h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
