/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CreditCard, QrCode, ArrowLeft, CheckCircle2, ShieldCheck, Landmark } from 'lucide-react';
import { Course } from '../types';

interface PaymentViewProps {
  course: Course;
  onPaymentSuccess: () => void;
  onCancel: () => void;
}

export default function PaymentView({ course, onPaymentSuccess, onCancel }: PaymentViewProps) {
  const [method, setMethod] = useState<'qr' | 'card'>('qr');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);

  // Card Form fields
  const [cardNo, setCardNo] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');

  // Generated QR Code Simulation
  // Creating a beautiful mock UPI landing QR code representing Skillforge course registration fee
  const upiUrl = `upi://pay?pa=pay@skillforge&pn=Skillforge%20LMS&am=${course.price}&cu=USD&tn=Unlock%20${encodeURIComponent(course.title)}`;

  const handleSimulatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsDone(true);
      setTimeout(() => {
        onPaymentSuccess();
      }, 1800);
    }, 2000);
  };

  return (
    <div className="max-w-xl mx-auto p-1 font-sans">
      <button
        onClick={onCancel}
        className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-900 border-2 border-slate-900 p-2.5 px-4 bg-white hover:bg-slate-50 transition mb-6 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-none"
        id="pay-back-btn"
      >
        <ArrowLeft size={14} strokeWidth={3} />
        Back to course overview
      </button>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-none border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] overflow-hidden"
      >
        {isDone ? (
          <div className="p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [1, 1.1, 1], opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-indigo-600 mb-6 bg-indigo-50 border-4 border-slate-900 p-5 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <CheckCircle2 size={64} strokeWidth={2.5} />
            </motion.div>
            <h3 className="text-3xl font-black text-slate-950 uppercase tracking-tight italic mb-2">Payment Completed!</h3>
            <p className="text-slate-650 text-sm font-semibold italic mb-6">
              Thank you for enrolling. You are now authorized to access the course content.
            </p>
            <div className="animate-pulse text-indigo-600 font-extrabold text-xs uppercase tracking-widest font-mono">
              Redirecting you to course dashboard...
            </div>
          </div>
        ) : (
          <div>
            <div className="bg-slate-900 text-white p-6 md:p-8 border-b-4 border-slate-900">
              <span className="text-[10px] uppercase tracking-widest text-[#FFF] bg-indigo-650 border-2 border-slate-950 px-3 py-1 font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-none">
                Skillforge Premium Course
              </span>
              <h2 className="text-xl md:text-2xl font-black mt-4 uppercase tracking-tight text-white">{course.title}</h2>
              <div className="flex justify-between items-baseline mt-4 border-t-2 border-slate-800 pt-4">
                <span className="text-slate-300 text-xs uppercase font-mono tracking-wider">Registration Access Fee</span>
                <span className="text-3xl md:text-4xl font-black text-rose-500">
                  ${course.price.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="p-6 md:p-8">
              {/* Payment Method Selector */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setMethod('qr')}
                  className={`flex items-center justify-center gap-2 p-3.5 rounded-none border-2 border-slate-900 text-xs font-black uppercase tracking-widest transition duration-200 cursor-pointer ${
                    method === 'qr'
                      ? 'bg-indigo-600 text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white hover:bg-slate-50 text-slate-900 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]'
                  }`}
                  id="tab-qr"
                >
                  <QrCode size={16} strokeWidth={2.5} />
                  QR Code Pay
                </button>
                <button
                  type="button"
                  onClick={() => setMethod('card')}
                  className={`flex items-center justify-center gap-2 p-3.5 rounded-none border-2 border-slate-900 text-xs font-black uppercase tracking-widest transition duration-200 cursor-pointer ${
                    method === 'card'
                      ? 'bg-indigo-600 text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white hover:bg-slate-50 text-slate-900 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]'
                  }`}
                  id="tab-card"
                >
                  <CreditCard size={16} strokeWidth={2.5} />
                  Credit Card
                </button>
              </div>

              {method === 'qr' ? (
                <div className="text-center p-4 border-2 border-dashed border-slate-305 rounded-none bg-slate-55">
                  <p className="text-slate-700 text-xs font-semibold mb-4 leading-relaxed uppercase tracking-tight">
                    Scan the QR code below using any mobile banking / payment app to authorize your enrollment
                  </p>
                  
                  {/* Styled QR Code Box */}
                  <div className="bg-white p-6 rounded-none inline-block border-2 border-slate-900 mb-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
                    <div className="relative w-44 h-44 mx-auto flex items-center justify-center bg-white p-2 rounded-none border-2 border-slate-205">
                      {/* Fake pixelated QR code layout for premium feels */}
                      <svg
                        className="w-full h-full text-slate-900"
                        viewBox="0 0 100 100"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {/* QR Code Anchor Blocks */}
                        <path d="M0 0h30v30H0zm5 5h20v20H5zm5 5h10v10H10z" />
                        <path d="M70 0h30v30H70zm5 5h20v20H75zm5 5h10v10H80z" />
                        <path d="M0 70h30v30H0zm5 75h20v20v-20zm5 5h10v10H10z" />
                        {/* QR Pixels / Dots */}
                        <rect x="40" y="5" width="8" height="8" />
                        <rect x="55" y="10" width="10" height="4" />
                        <rect x="45" y="25" width="12" height="6" />
                        <rect x="15" y="40" width="10" height="10" />
                        <rect x="35" y="45" width="20" height="8" />
                        <rect x="65" y="45" width="15" height="15" />
                        <rect x="85" y="35" width="10" height="10" />
                        <rect x="40" y="60" width="12" height="12" />
                        <rect x="60" y="70" width="8" height="20" />
                        <rect x="75" y="75" width="20" height="10" />
                        <rect x="45" y="85" width="10" height="10" />
                        {/* Mini Skillforge brand in the middle */}
                        <rect x="42" y="42" width="16" height="16" fill="white" />
                        <path d="M46 46h8v8h-8z" fill="#4f46e5" />
                      </svg>
                    </div>
                    <span className="text-[10px] font-black text-slate-100 bg-slate-900 rounded-none px-3 py-1 uppercase mt-3 inline-block tracking-widest border border-slate-950 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                      Merchant: Skillforge LMS
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1.5 mb-2">
                    <span className="text-xs font-black text-slate-800 tracking-wider">UPI ID: buy@skillforge</span>
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Secure transaction backed by PG Gateway API</span>
                  </div>

                  <form onSubmit={handleSimulatePayment} className="mt-6">
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full bg-slate-900 border-2 border-slate-900 text-white hover:bg-indigo-650 p-4 rounded-none font-black text-xs uppercase tracking-widest transition duration-200 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer flex justify-center items-center gap-2"
                      id="qr-submit-btn"
                    >
                      {isProcessing ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Verifying incoming direct payment...
                        </span>
                      ) : (
                        'I have completed the transfer'
                      )}
                    </button>
                  </form>
                </div>
              ) : (
                <form onSubmit={handleSimulatePayment} className="space-y-4">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-900 mb-1.5">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Mercer"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full border-2 border-slate-900 rounded-none p-3 text-xs font-black uppercase tracking-wider focus:outline-none focus:bg-slate-50 transition bg-white"
                      id="card-name-input"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-900 mb-1.5">
                      Card Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        maxLength={19}
                        placeholder="4111 2222 3333 4444"
                        value={cardNo}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
                          setCardNo(val);
                        }}
                        className="w-full border-2 border-slate-900 rounded-none p-3 pl-10 text-xs font-black uppercase tracking-wider focus:outline-none focus:bg-slate-50 transition bg-white font-mono"
                        id="card-no-input"
                      />
                      <CreditCard size={18} className="absolute left-3 top-3.5 text-slate-900" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-slate-900 mb-1.5">
                        Expiration
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={5}
                        placeholder="MM/YY"
                        value={expiry}
                        onChange={(e) => {
                          let val = e.target.value.replace(/\D/g, '');
                          if (val.length > 2) {
                            val = `${val.slice(0, 2)}/${val.slice(2, 4)}`;
                          }
                          setExpiry(val);
                        }}
                        className="w-full border-2 border-slate-900 rounded-none p-3 text-xs font-black transition bg-white font-mono text-center"
                        id="card-expiry-input"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-slate-900 mb-1.5">
                        CVV Code
                      </label>
                      <input
                        type="password"
                        required
                        maxLength={4}
                        placeholder="123"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                        className="w-full border-2 border-slate-900 rounded-none p-3 text-xs font-black transition bg-white font-mono text-center"
                        id="card-cvv-input"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full bg-slate-900 border-2 border-slate-900 text-white hover:bg-indigo-650 p-4 rounded-none font-black text-xs uppercase tracking-widest transition duration-200 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer flex justify-center items-center gap-2"
                      id="card-submit-btn"
                    >
                      {isProcessing ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Authorizing payment with bank...
                        </span>
                      ) : (
                        `Pay $${course.price.toFixed(2)} Securely`
                      )}
                    </button>
                  </div>
                </form>
              )}

              <div className="mt-8 border-t-2 border-dashed border-slate-200 pt-4 flex items-center justify-center gap-2 text-slate-500 text-[10px] font-black uppercase tracking-wider">
                <ShieldCheck size={16} className="text-emerald-600" strokeWidth={2.5} />
                <span>PCI-DSS Compliant 256-bit Encrypted Transaction</span>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
