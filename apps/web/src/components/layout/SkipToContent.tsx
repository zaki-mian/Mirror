import { motion } from 'framer-motion';

/**
 * SkipToContent — hidden until Tab-focused, then jumps to main content.
 * Standard WCAG 2.1 AA pattern for keyboard-only users.
 */
export function SkipToContent() {
    return (
        <motion.a
            href="#main-content"
            className="fixed top-0 left-0 z-[9999] px-6 py-3 bg-indigo-600 text-white text-sm font-medium
                       rounded-br-xl -translate-y-full focus:translate-y-0 transition-transform duration-200
                       outline-none focus:ring-1 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-[#030712]"
            tabIndex={0}
        >
            Skip to content
        </motion.a>
    );
}

export default SkipToContent;
