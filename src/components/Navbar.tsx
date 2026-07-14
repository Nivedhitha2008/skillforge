/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GraduationCap, LogOut, User, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  currentUser: UserType | null;
  onLogout: () => void;
  activeView:
  | 'listings'
  | 'student-dash'
  | 'admin-dash'
  | 'course-details'
  | 'quiz'
  | 'payment'
  | 'module-test';
  onNavigate: (
  view:
    | 'listings'
    | 'student-dash'
    | 'admin-dash'
    | 'course-details'
    | 'payment'
    | 'quiz'
    | 'module-test'
) => void;
}

export default function Navbar({ currentUser, onLogout, activeView, onNavigate }: NavbarProps) {
  return (
    <header className="bg-white border-b-2 border-slate-900 text-slate-900 font-sans sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('listings')} 
          className="flex items-center gap-2.5 cursor-pointer select-none group"
          id="brand-logo"
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-none border-2 border-slate-900 flex items-center justify-center text-white font-black shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] transition-all">
            <GraduationCap size={20} strokeWidth={3} />
          </div>
          <div>
            <span className="text-xl font-black text-slate-900 tracking-tighter uppercase italic text-indigo-700 underline decoration-4 underline-offset-4 block">Skillforge</span>
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold block mt-0.5 font-mono">
              Forge your future
            </span>
          </div>
        </div>

        {/* Global Navigation Links (if authenticated) */}
        {currentUser && (
          <nav className="hidden md:flex items-center gap-3 text-xs font-black tracking-widest uppercase">
            <button
              onClick={() => onNavigate('listings')}
              className={`px-4 py-2 rounded-none transition-all cursor-pointer border-2 ${
                activeView === 'listings' || activeView === 'course-details'
                  ? 'bg-indigo-600 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                  : 'text-slate-500 hover:text-slate-900 border-transparent hover:border-slate-900'
              }`}
              id="nav-lessons"
            >
              Classes
            </button>
            
            {currentUser.role === 'student' && (
              <button
                onClick={() => onNavigate('student-dash')}
                className={`px-4 py-2 rounded-none transition-all cursor-pointer border-2 ${
                  activeView === 'student-dash' 
                    ? 'bg-indigo-600 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]' 
                    : 'text-slate-500 hover:text-slate-900 border-transparent hover:border-slate-900'
                }`}
                id="nav-student-dashboard"
              >
                My Dashboard
              </button>
            )}

            {currentUser.role === 'admin' && (
              <button
                onClick={() => onNavigate('admin-dash')}
                className={`px-4 py-2 rounded-none transition-all cursor-pointer flex items-center gap-1.5 border-2 ${
                  activeView === 'admin-dash' 
                    ? 'bg-indigo-600 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]' 
                    : 'text-slate-500 hover:text-indigo-600 border-transparent hover:border-slate-900'
                }`}
                id="nav-admin-dashboard"
              >
                <ShieldCheck size={14} />
                Admin Panel
              </button>
            )}
          </nav>
        )}

        {/* Profile Card & Logout and Mobile control triggers */}
        <div className="flex items-center gap-4">
          {currentUser ? (
            <div className="flex items-center gap-4 border-l border-slate-200 pl-4 h-10">
              
              {/* User profile identifier block */}
              <div className="text-right hidden sm:block">
                <span className="block text-xs font-black uppercase tracking-wider text-slate-900">{currentUser.name}</span>
                <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                  {currentUser.role === 'admin' ? 'ADMIN' : 'STUDENT'}
                </span>
              </div>

              {/* Simple circle initials avatar */}
              <div className="w-9 h-9 rounded-none bg-slate-10 border-2 border-slate-900 flex items-center justify-center font-black text-indigo-650 text-xs shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
              </div>

              {/* Action Log out */}
              <button
                onClick={onLogout}
                title="Sign Out"
                className="hover:bg-slate-100 border-2 border-transparent hover:border-slate-900 text-slate-500 hover:text-rose-600 p-1.5 rounded-none transition cursor-pointer"
                id="sign-out-btn"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <span className="text-xs text-slate-400 uppercase font-mono tracking-wider font-bold">Sign In Required</span>
          )}
        </div>

      </div>
    </header>
  );
}
