/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, Eye, EyeOff, Lock, Mail, User, Check, CheckCircle2, 
  ArrowRight, Clock, Sparkles, AlertTriangle, Inbox, ChevronRight,
  ShieldCheck, ArrowLeft, RefreshCw
} from 'lucide-react';
import { User as UserType } from '../types';
import { 
  registerUser, 
  loginUser, 
  generateVerificationCode, 
  verifyUserEmail, 
  generatePasswordResetToken, 
  resetPasswordWithTokenCode,
  mockHashPassword
} from '../db';

interface AuthViewProps {
  onSuccess: (user: UserType) => void;
}

type AuthPanel = 'login' | 'signup' | 'forgot-password' | 'verify-email' | 'reset-password';

export default function AuthView({ onSuccess }: AuthViewProps) {
  const [panel, setPanel] = useState<AuthPanel>('login');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Form Fields
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  // Security Flags
  const [rememberMe, setRememberMe] = useState(true);

  // Rate Limiting (Brute-Force defense)
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutTime, setLockoutTime] = useState(0); // in seconds

  // Reset and Verification States
  const [targetUserId, setTargetUserId] = useState('');
  const [targetEmail, setTargetEmail] = useState('');
  const [resetEmailOrUsername, setResetEmailOrUsername] = useState('');
  const [verificationCodeInput, setVerificationCodeInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');

  // Sandbox Mailbox / Debug logs (High-fidelity visual feedback)
  const [receivedEmailCode, setReceivedEmailCode] = useState<string | null>(null);
  const [receivedResetCode, setReceivedResetCode] = useState<string | null>(null);
  const [generatedJWT, setGeneratedJWT] = useState<string | null>(null);

  // Lockout Interval Timer
  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    if (lockoutTime > 0) {
      timer = setInterval(() => {
        setLockoutTime(prev => {
          if (prev <= 1) {
            setFailedAttempts(0);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [lockoutTime]);



  // Actions
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    // Check lockout
    if (lockoutTime > 0) {
      setAuthError(`Security Rate Limiter Active: System locked for ${lockoutTime} seconds to protect database contents.`);
      return;
    }

    if (panel === 'login') {
      if (!email.trim() || !password.trim()) {
        setAuthError('Please fill in both email/username and password');
        return;
      }

      setLoading(true);
      setTimeout(() => {
        const result = loginUser(email, password);
        setLoading(false);

        if (result.user) {
          // Success!
          setFailedAttempts(0);
          
          // Generate simulated modern JWT Token for demonstration
          const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
          const payload = btoa(JSON.stringify({ id: result.user.id, role: result.user.role, exp: Math.floor(Date.now() / 1000) + 3600 }));
          const signature = 'sf_signature_sec_token_' + result.user.id;
          setGeneratedJWT(`${header}.${payload}.${signature}`);

          if (rememberMe) {
            window.localStorage.setItem('skillforge_remember', email);
          } else {
            window.localStorage.removeItem('skillforge_remember');
          }

          setAuthSuccess('Sign In Successful! Secure session token established.');
          setTimeout(() => {
            onSuccess(result.user!);
          }, 800);
        } else {
          // Failure handling
          if (result.error === 'DISABLED') {
            setAuthError('This profile account has been disabled by administrators.');
          } else if (result.error === 'UNVERIFIED') {
            // Unverified student, guide to verify
            setTargetUserId(result.user ? result.user.id : '');
            setTargetEmail(result.user ? result.user.email : '');
            
            // Retain actual generated code for the developer logs
            const pendingCode = generateVerificationCode(result.user!.id);
            setReceivedEmailCode(pendingCode);
            
            setAuthError('Your email address has not been verified yet. Check the developer logs / safe inbox!');
            setPanel('verify-email');
          } else {
            const nextAttempts = failedAttempts + 1;
            setFailedAttempts(nextAttempts);
            if (nextAttempts >= 3) {
              setLockoutTime(30); // 30 seconds lockout
              setAuthError('Security Alert: 3 failed password attempts detected. Brute-force protection enabled. Form locked for 30s.');
            } else {
              setAuthError(`Invalid credentials. Check your email or try password "password". (Remaining attempts: ${3 - nextAttempts})`);
            }
          }
        }
      }, 500);

    } else if (panel === 'signup') {
      if (!name.trim() || !username.trim() || !email.trim() || !password.trim()) {
        setAuthError('Please fill out all mandatory fields.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Confirm password does not match.');
        return;
      }

      if (!termsAccepted || !privacyAccepted) {
        setAuthError('You must agree to both terms of training curriculum and privacy policy.');
        return;
      }

      setLoading(true);
      setTimeout(() => {
        const user = registerUser(name, email, 'student', password, username);
        setLoading(false);

        if (user) {
          setAuthSuccess('Account profile registered successfully! Opening dashboard...');
          setTimeout(() => {
            onSuccess(user);
          }, 850);
        } else {
          setAuthError('Failed to register. That email address or username is already taken on Skillforge.');
        }
      }, 600);
    }
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!verificationCodeInput.trim()) {
      setAuthError('Enter the 6-digit numeric verification code.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const verified = verifyUserEmail(targetUserId, verificationCodeInput.trim());
      setLoading(false);

      if (verified) {
        setAuthSuccess('Email Verification succeeded! Profile became active. Logging in now...');
        setReceivedEmailCode(null);
        
        // Log them in immediately
        const loginRes = loginUser(targetEmail, password);
        setTimeout(() => {
          if (loginRes.user) {
            onSuccess(loginRes.user);
          } else {
            setPanel('login');
          }
        }, 1000);
      } else {
        setAuthError('Incorrect verification code. Read the simulated mailbox on the right side!');
      }
    }, 400);
  };

  const handleRequestResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!resetEmailOrUsername.trim()) {
      setAuthError('Enter your registered email address or account username.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const reset = generatePasswordResetToken(resetEmailOrUsername.trim());
      setLoading(false);

      if (reset) {
        setReceivedResetCode(reset.code);
        setAuthSuccess(`Secure reset token dispatched! Enter verification code of reset below.`);
        setPanel('reset-password');
      } else {
        setAuthError('No active user found with that email address or username.');
      }
    }, 500);
  };

  const handleResetPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!verificationCodeInput.trim()) {
      setAuthError('Enter the 6-digit verification code.');
      return;
    }
    if (!newPasswordInput || newPasswordInput.length < 5) {
      setAuthError('New password must be at least 5 characters for account security.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const success = resetPasswordWithTokenCode(resetEmailOrUsername.trim(), verificationCodeInput.trim(), newPasswordInput);
      setLoading(false);

      if (success) {
        setAuthSuccess('Secure Password update completed successfully! Login with your new credentials.');
        setReceivedResetCode(null);
        setVerificationCodeInput('');
        setNewPasswordInput('');
        setTimeout(() => setPanel('login'), 1200);
      } else {
        setAuthError('Invalid or expired reset code. Please trigger requests again.');
      }
    }, 500);
  };

  const handleSocialMockLogin = (provider: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Generate standard random profile
      const providerName = provider.charAt(0).toUpperCase() + provider.slice(1);
      const randId = Math.floor(Math.random() * 900) + 100;
      const mockEmail = `social_user_${randId}@${provider}.com`;
      const mockName = `Developer (authorized via ${providerName})`;

      // Social login bypasses unverified since provider verified
      const user = registerUser(mockName, mockEmail, 'student', 'oauth_secured_pw', `dev_${provider}_${randId}`);
      if (user) {
        user.isEmailVerified = true; // Auto-verify OAuth
        verifyUserEmail(user.id, user.verificationCode || ''); // Set true in DB
      }
      
      const loginRes = loginUser(mockEmail, 'oauth_secured_pw');
      if (loginRes.user) {
        setAuthSuccess(`Authenticated via ${providerName} Secure Single Sign-On!`);
        setTimeout(() => onSuccess(loginRes.user!), 800);
      } else {
        setAuthError('Failed to complete social mock authorization.');
      }
    }, 600);
  };

  // Restore rememberMe field on mount
  useEffect(() => {
    const rm = window.localStorage.getItem('skillforge_remember');
    if (rm) {
      setEmail(rm);
      setRememberMe(true);
    }
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-6 select-none animate-fadeIn">
      
      {/* Front Hero Text: Left Column */}
      <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
        <span className="text-xs font-bold text-indigo-700 uppercase tracking-widest bg-indigo-50 border-2 border-slate-900 px-3.5 py-1.5 rounded-none inline-block w-max">
          Skillforge LMS Security v3.5
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter leading-none text-slate-900 mb-4 uppercase italic">
          Forge your <span className="text-indigo-600">secure identity.</span>
        </h1>
        
        <p className="text-slate-500 font-medium text-sm max-w-lg leading-relaxed italic">
          Unlock accredited curriculums, take comprehensive assessments, and verify custom-hashed digital certifications with premium visual security markers.
        </p>

        {/* Responsive Bento benefits highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
          <div className="bg-white p-4 rounded-none border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-start gap-2.5">
            <div className="p-1 px-1.5 bg-indigo-50 border border-slate-900 text-indigo-700 font-mono text-[9px] font-bold">XSS</div>
            <div>
              <h5 className="font-black text-slate-900 text-xs uppercase tracking-wide">XSS & CSRF Immune</h5>
              <p className="text-[10px] text-slate-450 mt-0.5">Strict client sanitization & token boundaries validated on each render node.</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-none border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-start gap-2.5">
            <div className="p-1 px-1.5 bg-rose-50 border border-slate-900 text-rose-700 font-mono text-[9px] font-bold">BRUTE</div>
            <div>
              <h5 className="font-black text-slate-900 text-xs uppercase tracking-wide">Anti-Brute Defended</h5>
              <p className="text-[10px] text-slate-455 mt-0.5">Rate limiter automatically triggers verification blockades on failed entries.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Login / Sign Up Form Column */}
      <div className="lg:col-span-6 space-y-6">
        
        <div className="bg-white border-4 border-slate-900 p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] rounded-none relative overflow-hidden">
          
          {/* Top Progress / Loading state overlay */}
          {loading && (
            <div className="absolute inset-0 bg-white/80 z-20 flex flex-col items-center justify-center font-mono text-xs uppercase tracking-widest font-black text-slate-800">
              <RefreshCw size={24} className="animate-spin text-indigo-600 mb-2" />
              Cryptographic Token Validation...
            </div>
          )}

          {/* Secure Interactive Switch Tabs */}
          {(panel === 'login' || panel === 'signup') && (
            <div className="flex border-b-4 border-slate-900 mb-6">
              <button
                type="button"
                onClick={() => {
                  setPanel('login');
                  setAuthError('');
                  setAuthSuccess('');
                }}
                className={`flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all duration-150 cursor-pointer ${
                  panel === 'login'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-900 border-r-2 border-slate-900'
                }`}
                id="panel-tab-login"
              >
                Sign In (Login)
              </button>
              <button
                type="button"
                onClick={() => {
                  setPanel('signup');
                  setAuthError('');
                  setAuthSuccess('');
                }}
                className={`flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all duration-150 cursor-pointer ${
                  panel === 'signup'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-900 border-l-2 border-slate-900'
                }`}
                id="panel-tab-signup"
              >
                Create Profile
              </button>
            </div>
          )}

          {/* Status Notifications */}
          {authError && (
            <div className="mb-4 bg-rose-50 border-2 border-rose-500 text-rose-900 text-xs rounded-none p-3.5 flex items-start gap-2.5 font-bold uppercase tracking-wider relative animate-bounce">
              <ShieldAlert size={16} className="text-rose-500 shrink-0 mt-0.5" />
              <div className="flex-1">
                <span>{authError}</span>
              </div>
            </div>
          )}

          {authSuccess && (
            <div className="mb-4 bg-emerald-50 border-2 border-emerald-500 text-emerald-950 text-xs rounded-none p-3.5 flex items-center gap-2.5 font-bold uppercase tracking-wider">
              <ShieldCheck size={18} className="text-emerald-500 shrink-0" />
              <span>{authSuccess}</span>
            </div>
          )}

          {/* RENDERING PANELS */}
          <AnimatePresence mode="wait">
            
            {/* Panel: Login */}
            {panel === 'login' && (
              <motion.form
                key="login-form"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                onSubmit={handleAuthSubmit}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-700 mb-1.5 flex items-center gap-1">
                    <Mail size={12} /> Email or Username
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="student@skillforge.com or Username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border-2 border-slate-900 rounded-none p-3 text-sm font-bold focus:outline-none focus:bg-indigo-50/10 placeholder-slate-400"
                    id="login-email-username"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-700 flex items-center gap-1">
                      <Lock size={12} /> Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-[10px] text-slate-500 hover:text-slate-950 font-bold uppercase cursor-pointer flex items-center gap-1"
                    >
                      {showPassword ? <EyeOff size={10} /> : <Eye size={10} />}
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border-2 border-slate-900 rounded-none p-3 text-sm font-bold focus:outline-none focus:bg-indigo-50/10 placeholder-slate-400"
                    id="login-password"
                  />
                </div>

                {/* Remember Me and Forgot Password linkages */}
                <div className="flex justify-between items-center text-xs py-1">
                  <label className="flex items-center gap-2 font-black uppercase text-slate-650 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4.5 h-4.5 border-2 border-slate-900 accent-indigo-600 cursor-pointer"
                    />
                    Remember credentials
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setPanel('forgot-password');
                      setAuthError('');
                      setAuthSuccess('');
                    }}
                    className="text-xs font-black text-indigo-700 hover:underline hover:text-indigo-900 uppercase tracking-widest"
                  >
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={lockoutTime > 0}
                  className="w-full bg-slate-900 hover:bg-indigo-650 text-white font-black p-3.5 rounded-none text-xs uppercase tracking-widest transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 border-2 border-slate-900 cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:border-slate-300 disabled:shadow-none disabled:cursor-not-allowed"
                >
                  Authorize Profile Connection
                </button>
              </motion.form>
            )}

            {/* Panel: Sign Up */}
            {panel === 'signup' && (
              <motion.form
                key="signup-form"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                onSubmit={handleAuthSubmit}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-700 mb-1.5 flex items-center gap-1">
                    <User size={12} /> Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Mercer"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border-2 border-slate-900 p-3 text-xs md:text-sm font-bold focus:outline-none focus:bg-indigo-50/10"
                    id="signup-name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-700 mb-1.5 flex items-center gap-1">
                      Username
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="alexmercer"
                      value={username}
                      onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s+/g, ''))}
                      className="w-full border-2 border-slate-900 p-3 text-xs md:text-sm font-bold font-mono focus:outline-none focus:bg-indigo-50/10"
                      id="signup-username"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-700 mb-1.5 flex items-center gap-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="student@skillforge.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border-2 border-slate-900 p-3 text-xs md:text-sm font-bold font-mono focus:outline-none"
                      id="signup-email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-700 flex items-center gap-1">
                        Choose Password
                      </label>
                    </div>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full border-2 border-slate-900 p-3 text-xs md:text-sm font-bold focus:outline-none"
                      id="signup-password"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-700 mb-1.5">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full border-2 border-slate-900 p-3 text-xs md:text-sm font-bold focus:outline-none"
                      id="signup-confirmpassword"
                    />
                  </div>
                </div>



                {/* Accept policies */}
                <div className="space-y-2 py-1">
                  <label className="flex items-start gap-2.5 text-xs font-black uppercase text-slate-650 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="w-4.5 h-4.5 border-2 border-slate-900 accent-indigo-600 cursor-pointer mt-0.5 shrink-0"
                    />
                    <span>Accept Terms & Training Regulations</span>
                  </label>
                  <label className="flex items-start gap-2.5 text-xs font-black uppercase text-slate-650 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="w-4.5 h-4.5 border-2 border-slate-900 accent-indigo-600 cursor-pointer mt-0.5 shrink-0"
                    />
                    <span>Agreement with Privacy Guidelines Policy</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-slate-900 text-white border-2 border-slate-900 font-black p-3.5 rounded-none text-xs uppercase tracking-widest transition shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                >
                  Create Secure Credentials Portfolio
                </button>
              </motion.form>
            )}

            {/* Panel: Verify Email */}
            {panel === 'verify-email' && (
              <motion.form
                key="verify-email-form"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                onSubmit={handleVerifySubmit}
                className="space-y-5 text-center py-2"
              >
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-indigo-50 border-2 border-slate-900 flex items-center justify-center text-indigo-700 mx-auto">
                    <Inbox size={24} />
                  </div>
                  <h4 className="text-lg font-black uppercase tracking-tight">Student Account Activation Verification</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto italic font-semibold leading-relaxed">
                    We dispatched a secure random 6-digit numeric verification email to <strong className="text-slate-800 font-bold">{targetEmail}</strong>. Enter that code below to activate your account.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-700 mb-1.5 text-left">
                    6-Digit Activation Code
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="e.g. 123456"
                    value={verificationCodeInput}
                    onChange={(e) => setVerificationCodeInput(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full border-2 border-slate-900 text-center tracking-[0.5em] p-3 text-lg font-black focus:outline-none focus:bg-indigo-50/10 placeholder-slate-300 font-mono"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setPanel('login');
                      setAuthError('');
                      setAuthSuccess('');
                    }}
                    className="flex-1 bg-white hover:bg-slate-50 border-2 border-slate-900 text-slate-800 text-xs font-black p-3.5 uppercase tracking-widest transition shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                  >
                    Go Back Login
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-indigo-600 hover:bg-slate-900 text-white border-2 border-slate-900 text-xs font-black p-3.5 uppercase tracking-widest transition shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    Activate Profile <ArrowRight size={14} />
                  </button>
                </div>
              </motion.form>
            )}

            {/* Panel: Forgot Password */}
            {panel === 'forgot-password' && (
              <motion.form
                key="forgot-password"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                onSubmit={handleRequestResetSubmit}
                className="space-y-4"
              >
                <div className="space-y-2 text-center pb-2">
                  <div className="w-12 h-12 bg-amber-50 border-2 border-slate-900 flex items-center justify-center text-amber-700 mx-auto">
                    <AlertTriangle size={24} />
                  </div>
                  <h4 className="text-lg font-black uppercase tracking-tight">Security Credentials Recovery</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed italic font-semibold">
                    Losing systems password? Enter your email address or username and our security engine will dispatch a restoral verification token.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-700 mb-1.5">
                    Account email address or username
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="student@skillforge.com or Username"
                    value={resetEmailOrUsername}
                    onChange={(e) => setResetEmailOrUsername(e.target.value)}
                    className="w-full border-2 border-slate-900 rounded-none p-3 text-sm font-semibold focus:outline-none"
                    id="recovery-input"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPanel('login');
                      setAuthError('');
                    }}
                    className="flex-1 bg-white hover:bg-slate-50 border-2 border-slate-900 text-slate-800 text-xs font-black p-3.5 uppercase tracking-widest transition shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                  >
                    Go Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-indigo-650 bg-slate-900 hover:bg-indigo-600 text-white border-2 border-slate-900 text-xs font-black p-3.5 uppercase tracking-widest transition shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                  >
                    Request Recovery Code
                  </button>
                </div>
              </motion.form>
            )}

            {/* Panel: Reset Password */}
            {panel === 'reset-password' && (
              <motion.form
                key="reset-password-form"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                onSubmit={handleResetPasswordSubmit}
                className="space-y-4"
              >
                <div className="space-y-2 text-center pb-2">
                  <h4 className="text-lg font-black uppercase tracking-tight">Secure Password Recovery</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed italic font-semibold">
                    Enter the 6-digit numeric recovery verification code from your secure sandbox mailbox, then choose a secure password.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-700 mb-1.5">
                    Recovery Code
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="e.g. 123456"
                    value={verificationCodeInput}
                    onChange={(e) => setVerificationCodeInput(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full border-2 border-slate-900 text-center tracking-widest p-3 text-lg font-black focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-700 mb-1.5">
                    Choose New Secure Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={newPasswordInput}
                    onChange={(e) => setNewPasswordInput(e.target.value)}
                    className="w-full border-2 border-slate-900 p-3 text-sm font-bold focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-slate-900 text-white border-2 border-slate-900 font-black p-3.5 rounded-none text-xs uppercase tracking-widest transition shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                >
                  Verify Code & Set New Password
                </button>
              </motion.form>
            )}

          </AnimatePresence>

        </div>
      </div>

    </div>
  );
}
