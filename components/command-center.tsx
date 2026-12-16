'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Command, X, ArrowRight, FileText, Layout, Mail, Github, Linkedin, ClipboardCopy, ScrollText } from 'lucide-react';
import { useRouter } from 'next/navigation';

const OPEN_EVENT = 'command-center:open';

/** Opens the command menu from anywhere (the nav's ⌘K button). */
export function openCommandCenter() {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT));
}

export function CommandCenter() {
    const [isOpen, setIsOpen] = React.useState(false);
    const [query, setQuery] = React.useState('');
    const [copied, setCopied] = React.useState(false);
    const router = useRouter();

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setIsOpen((open) => !open);
            }
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };

        const open = () => setIsOpen(true);
        document.addEventListener('keydown', down);
        window.addEventListener(OPEN_EVENT, open);
        return () => {
            document.removeEventListener('keydown', down);
            window.removeEventListener(OPEN_EVENT, open);
        };
    }, []);

    const actions = [
        { id: 'home', name: 'Go Home', icon: Layout, shortcut: 'G H', url: '/' },
        { id: 'blog', name: 'Go to Blog', icon: FileText, shortcut: 'G B', url: '/blog' },
        { id: 'resume', name: 'View Resume', icon: ScrollText, shortcut: 'G R', url: '/resume' },
        { id: 'projects', name: 'View All Projects', icon: Layout, shortcut: 'G P', url: '/projects' },
        { id: 'github', name: 'GitHub Profile', icon: Github, shortcut: 'S G', url: 'https://github.com/fadigatardzenyuy' },
        { id: 'linkedin', name: 'LinkedIn Connect', icon: Linkedin, shortcut: 'S L', url: 'https://www.linkedin.com/in/abdul-fadiga-775a5a284/' },
        { id: 'contact', name: 'Send Email', icon: Mail, shortcut: 'S E', url: 'mailto:fadidevstudio@gmail.com' },
        { id: 'copy-email', name: copied ? 'Email Copied!' : 'Copy Email Address', icon: ClipboardCopy, shortcut: 'C E', url: '__copy_email__' },
    ];

    const filteredActions = query === ''
        ? actions
        : actions.filter((action) =>
            action.name.toLowerCase().includes(query.toLowerCase())
        );

    const handleSelect = (url: string) => {
        if (url === '__copy_email__') {
            navigator.clipboard.writeText('fadidevstudio@gmail.com');
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
            return;
        }
        if (url.startsWith('http') || url.startsWith('mailto')) {
            window.open(url, '_blank');
        } else {
            router.push(url);
        }
        setIsOpen(false);
        setQuery('');
    };

    return (
        <>

            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-ink/40 backdrop-blur-sm pointer-events-auto"
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: -20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -20 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            role="dialog"
                            aria-modal="true"
                            aria-label="Command menu"
                            className="relative w-full max-w-2xl rounded-2xl border border-hairline bg-white text-ink shadow-[0_32px_96px_-24px_rgba(20,55,43,0.5)] overflow-hidden pointer-events-auto"
                        >
                            <div className="flex items-center px-6 py-4 border-b border-hairline">
                                <Search className="h-5 w-5 opacity-30" />
                                <input
                                    autoFocus
                                    placeholder="Search commands..."
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-lg font-medium placeholder:text-muted"
                                />
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-paper rounded-lg transition-colors"
                                >
                                    <X className="h-4 w-4 opacity-30" />
                                </button>
                            </div>

                            <div className="p-2 max-h-[60vh] overflow-y-auto hide-scrollbar">
                                {filteredActions.length > 0 ? (
                                    filteredActions.map((action) => (
                                        <button
                                            key={action.id}
                                            onClick={() => handleSelect(action.url)}
                                            className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-paper group transition-all text-left"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="h-10 w-10 rounded-lg bg-paper border border-hairline flex items-center justify-center group-hover:bg-lime group-hover:border-lime group-hover:text-forest transition-all">
                                                    <action.icon className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <p className="font-bold">{action.name}</p>
                                                    <p className="text-xs font-medium text-muted uppercase tracking-widest">{action.url}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <span className="text-[10px] font-black opacity-20 uppercase tracking-tighter decoration-slice">Navigate</span>
                                                <ArrowRight className="h-4 w-4 text-forest" />
                                            </div>
                                        </button>
                                    ))
                                ) : (
                                    <div className="p-12 text-center opacity-30">
                                        <p className="text-sm font-bold uppercase tracking-widest">No commands found</p>
                                    </div>
                                )}
                            </div>

                            <div className="px-6 py-4 border-t border-hairline bg-paper flex items-center justify-between opacity-30">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Select an action to continue</p>
                                <div className="flex gap-4">
                                    <div className="flex items-center gap-1.5 uppercase tracking-tighter text-[10px] font-black">
                                        <Command className="h-3 w-3" /> <span className="underline decoration-lime">K</span> to toggle
                                    </div>
                                    <div className="flex items-center gap-1.5 uppercase tracking-tighter text-[10px] font-black">
                                        ESC to Close
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
