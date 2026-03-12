import { Component, type ErrorInfo, type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error('[Mirror Error Boundary]', error, info);
    }

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) return this.props.fallback;

            return (
                <div className="min-h-screen bg-[#020108] flex items-center justify-center p-6 font-sans">
                    <div className="fixed inset-0 pointer-events-none">
                        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-rose-950/15 rounded-full blur-[160px]" />
                    </div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative z-10 max-w-md w-full text-center space-y-6"
                    >
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-500/10 border border-rose-500/15 flex items-center justify-center text-3xl">
                            🪞
                        </div>
                        <h1 className="text-2xl font-[200] text-white">Something fractured</h1>
                        <p className="text-sm text-white/30 leading-relaxed">
                            Mirror encountered an unexpected error. Your data is safe — this is a temporary glitch in the reflection.
                        </p>
                        {this.state.error && (
                            <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] text-left">
                                <p className="text-[10px] text-white/15 font-mono break-all">{this.state.error.message}</p>
                            </div>
                        )}
                        <div className="flex gap-3 justify-center">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => this.setState({ hasError: false, error: null })}
                                className="px-6 py-3 rounded-xl bg-white/[0.05] border border-white/[0.05] text-white text-sm font-medium hover:bg-white/[0.05] transition-all"
                            >
                                Try Again
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => { window.location.href = '/dashboard'; }}
                                className="px-6 py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium hover:bg-indigo-500/15 transition-all"
                            >
                                Return Home
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
