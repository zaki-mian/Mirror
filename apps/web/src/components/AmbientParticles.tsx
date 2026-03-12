import { useEffect, useRef } from 'react';

/**
 * AmbientParticles — subtle floating dots that drift upward,
 * giving the app a living, breathing feel. Renders on a canvas
 * behind all content. Lightweight and GPU-accelerated.
 */
export function AmbientParticles({ count = 40, color = 'rgba(99,102,241,0.12)' }: { count?: number; color?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId: number;
        let mounted = true;

        const particles: { x: number; y: number; r: number; vy: number; vx: number; alpha: number }[] = [];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        // Initialize particles
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 1.5 + 0.5,
                vy: -(Math.random() * 0.3 + 0.1),
                vx: (Math.random() - 0.5) * 0.15,
                alpha: Math.random() * 0.5 + 0.1,
            });
        }

        const animate = () => {
            if (!mounted) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (const p of particles) {
                p.x += p.vx;
                p.y += p.vy;

                // Wrap around
                if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
                if (p.x < -10) p.x = canvas.width + 10;
                if (p.x > canvas.width + 10) p.x = -10;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = color.replace(/[\d.]+\)$/, `${p.alpha})`);
                ctx.fill();
            }

            animationId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            mounted = false;
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
        };
    }, [count, color]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0"
            style={{ opacity: 0.6 }}
        />
    );
}

export default AmbientParticles;
