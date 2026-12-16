'use client';

import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function ContactForm() {
    const [status, setStatus] = useState<Status>('idle');
    const [form, setForm] = useState({ name: '', email: '', message: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            if (!res.ok) throw new Error();
            setStatus('success');
            setForm({ name: '', email: '', message: '' });
        } catch {
            setStatus('error');
        }
    };

    const inputClass = "w-full rounded-2xl border border-hairline bg-white px-5 py-4 font-medium text-ink outline-none transition-all placeholder:text-muted/70 focus:border-forest focus:ring-2 focus:ring-lime";

    return (
        <AnimatePresence mode="wait">
            {status === 'success' ? (
                <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 gap-4 text-center"
                >
                    <CheckCircle className="h-10 w-10 text-forest" />
                    <h3 className="font-display text-xl font-semibold text-forest">Message sent!</h3>
                    <p className="max-w-xs text-sm text-muted">I&apos;ll get back to you within 24 hours.</p>
                    <button
                        onClick={() => setStatus('idle')}
                        className="mt-4 text-xs font-bold uppercase tracking-widest text-forest hover:underline"
                    >
                        Send another
                    </button>
                </motion.div>
            ) : (
                <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Name</label>
                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                placeholder="Your name"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Email</label>
                            <input
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                placeholder="your@email.com"
                                className={inputClass}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Message</label>
                        <textarea
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            required
                            rows={5}
                            placeholder="Tell me about your project..."
                            className={`${inputClass} resize-none`}
                        />
                    </div>

                    {status === 'error' && (
                        <div className="flex items-center gap-2 text-sm font-medium text-red-700">
                            <AlertCircle className="h-4 w-4" />
                            Something went wrong. Try emailing directly: fadidevstudio@gmail.com
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="flex w-full items-center justify-center gap-3 rounded-full bg-forest px-8 py-4 font-semibold text-paper transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {status === 'loading' ? (
                            <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
                        ) : (
                            <><Send className="h-4 w-4" /> Send Message</>
                        )}
                    </button>
                </motion.form>
            )}
        </AnimatePresence>
    );
}
