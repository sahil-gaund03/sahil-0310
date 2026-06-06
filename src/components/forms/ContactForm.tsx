import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { GlowButton } from '../ui/GlowButton';

export const ContactForm: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!form.name.trim()) {
      tempErrors.name = "SYSTEM ALERT: NAME REQUIRED";
    } else if (form.name.length > 80) {
      tempErrors.name = "SYSTEM ALERT: NAME TOO LONG (MAX 80 CHARACTERS)";
    }
    
    if (!form.email.trim()) {
      tempErrors.email = "SYSTEM ALERT: EMAIL REQUIRED";
    } else if (form.email.length > 120) {
      tempErrors.email = "SYSTEM ALERT: EMAIL TOO LONG (MAX 120 CHARACTERS)";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = "SYSTEM ALERT: INVALID ENVELOPE FORMAT";
    }
    
    if (!form.subject.trim()) {
      tempErrors.subject = "SYSTEM ALERT: SUBJECT REQUIRED";
    } else if (form.subject.length > 120) {
      tempErrors.subject = "SYSTEM ALERT: SUBJECT TOO LONG (MAX 120 CHARACTERS)";
    }
    
    if (!form.message.trim()) {
      tempErrors.message = "SYSTEM ALERT: PAYLOAD EMPTY";
    } else if (form.message.length > 1000) {
      tempErrors.message = "SYSTEM ALERT: PAYLOAD TOO LONG (MAX 1000 CHARACTERS)";
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setLoading(true);
    // Simulate terminal sending payload
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      // Reset success banner after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Clear error on type
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left select-none">
      
      {/* Toast / Status Banner */}
      {submitted && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs animate-fade-in shadow-[0_0_15px_rgba(16,185,129,0.1)]">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>DATALINK ESTABLISHED: Message prepared successfully.</span>
        </div>
      )}

      {/* Name Input */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[11px] font-mono font-semibold tracking-[0.12em] text-white/[0.42] uppercase">
          Sender Name // Node Identifier
        </label>
        <div className="relative">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="ENTER YOUR NAME"
            maxLength={80}
            className={`w-full h-[50px] bg-[rgba(10,10,12,0.72)] backdrop-blur-[20px] border ${
              errors.name ? 'border-rose-500/50 shadow-[0_0_10px_rgba(244,63,94,0.1)]' : 'border-white/[0.08] focus:border-indigo-500/40 focus:shadow-[0_0_15px_rgba(129,140,248,0.15)]'
            } rounded-xl px-[18px] text-[13px] font-display text-white placeholder-white/25 outline-none transition-all duration-300 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)]`}
          />
          {errors.name && (
            <span className="text-[9px] font-mono text-rose-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.name}
            </span>
          )}
        </div>
      </div>

      {/* Email Input */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[11px] font-mono font-semibold tracking-[0.12em] text-white/[0.42] uppercase">
          Sender Email // Transmission Origin
        </label>
        <div className="relative">
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="ENTER YOUR EMAIL"
            maxLength={120}
            className={`w-full h-[50px] bg-[rgba(10,10,12,0.72)] backdrop-blur-[20px] border ${
              errors.email ? 'border-rose-500/50 shadow-[0_0_10px_rgba(244,63,94,0.1)]' : 'border-white/[0.08] focus:border-indigo-500/40 focus:shadow-[0_0_15px_rgba(129,140,248,0.15)]'
            } rounded-xl px-[18px] text-[13px] font-display text-white placeholder-white/25 outline-none transition-all duration-300 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)]`}
          />
          {errors.email && (
            <span className="text-[9px] font-mono text-rose-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.email}
            </span>
          )}
        </div>
      </div>

      {/* Subject Input */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[11px] font-mono font-semibold tracking-[0.12em] text-white/[0.42] uppercase">
          Transmission Subject // Core Header
        </label>
        <div className="relative">
          <input
            type="text"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="SPECIFY TRANSACTION SUBJECT"
            maxLength={120}
            className={`w-full h-[50px] bg-[rgba(10,10,12,0.72)] backdrop-blur-[20px] border ${
              errors.subject ? 'border-rose-500/50 shadow-[0_0_10px_rgba(244,63,94,0.1)]' : 'border-white/[0.08] focus:border-indigo-500/40 focus:shadow-[0_0_15px_rgba(129,140,248,0.15)]'
            } rounded-xl px-[18px] text-[13px] font-display text-white placeholder-white/25 outline-none transition-all duration-300 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)]`}
          />
          {errors.subject && (
            <span className="text-[9px] font-mono text-rose-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.subject}
            </span>
          )}
        </div>
      </div>

      {/* Message TextArea */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[11px] font-mono font-semibold tracking-[0.12em] text-white/[0.42] uppercase">
          Transmission Payload // Data Stream
        </label>
        <div className="relative">
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="WRITE MESSAGE STREAM DETAILS..."
            rows={5}
            maxLength={1000}
            className={`w-full bg-[rgba(10,10,12,0.72)] backdrop-blur-[20px] border ${
              errors.message ? 'border-rose-500/50 shadow-[0_0_10px_rgba(244,63,94,0.1)]' : 'border-white/[0.08] focus:border-indigo-500/40 focus:shadow-[0_0_15px_rgba(129,140,248,0.15)]'
            } rounded-xl px-[18px] py-3.5 text-[13px] font-display text-white placeholder-white/25 outline-none transition-all duration-300 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)] resize-none`}
          />
          {errors.message && (
            <span className="text-[9px] font-mono text-rose-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.message}
            </span>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <GlowButton
        type="submit"
        variant="hud"
        className="w-full mt-2"
        icon={
          <Send className={`w-4 h-4 text-white/70 group-hover:text-white transition-transform ${loading ? 'animate-bounce' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'}`} />
        }
      >
        {loading ? 'BROADCASTING DATA...' : 'TRANSMIT MESSAGE'}
      </GlowButton>
    </form>
  );
};
