import { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info, X, Sparkles } from 'lucide-react';

type ToastType = 'success' | 'warning' | 'info' | 'achievement';

interface Toast {
    id: string;
    type: ToastType;
    title: string;
    message?: string;
    duration?: number;
}

interface ToastContextType {
    toast: (type: ToastType, title: string, message?: string, duration?: number) => void;
}

const ToastContext = createContext<ToastContextType>({ toast: () => { } });

export function useToast() {
    return useContext(ToastContext);
}

const TOAST_CONFIG: Record<ToastType, { icon: React.ElementType; bg: string; border: string; accent: string }> = {
    success: { icon: CheckCircle2, bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', accent: 'text-emerald-400' },
    warning: { icon: AlertTriangle, bg: 'bg-amber-500/10', border: 'border-amber-500/20', accent: 'text-amber-400' },
    info: { icon: Info, bg: 'bg-indigo-500/10', border: 'border-indigo-500/20', accent: 'text-indigo-400' },
    achievement: { icon: Sparkles, bg: 'bg-purple-500/10', border: 'border-purple-500/20', accent: 'text-purple-400' },
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToast = useCallback((type: ToastType, title: string, message?: string, duration: number = 4000) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
        setToasts(prev => [...prev, { id, type, title, message, duration }]);

        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, duration);
    }, []);

    const removeToast = (id: string) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ toast: addToast }}>
            {children}

            {/* Toast container */}
            <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
                <AnimatePresence>
                    {toasts.map(t => {
                        const config = TOAST_CONFIG[t.type];
                        const Icon = config.icon;
                        return (
                            <motion.div
                                key={t.id}
                                initial={{ opacity: 0, x: 80, scale: 0.95 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: 80, scale: 0.95 }}
                                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                                className={`pointer-events-auto flex items-start gap-3 p-4 rounded-2xl border ${config.border} ${config.bg} backdrop-blur-xl shadow-xl`}
                            >
                                <Icon className={`w-5 h-5 ${config.accent} shrink-0 mt-0.5`} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-white">{t.title}</p>
                                    {t.message && <p className="text-xs text-white/30 mt-0.5 leading-relaxed">{t.message}</p>}
                                </div>
                                <button onClick={() => removeToast(t.id)} className="text-white/15 hover:text-white transition-colors shrink-0">
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}
