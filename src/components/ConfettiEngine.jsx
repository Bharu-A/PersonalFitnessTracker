import React, { useEffect, useRef } from 'react';

export default function ConfettiEngine({ trigger }) {
    const canvasRef = useRef(null);
    const particles = useRef([]);
    const animationId = useRef(null);

    useEffect(() => {
        if (trigger) spawn();
    }, [trigger]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let w = canvas.width = window.innerWidth;
        let h = canvas.height = window.innerHeight;

        const resize = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);

        const loop = () => {
            ctx.clearRect(0, 0, w, h);

            for (let i = particles.current.length - 1; i >= 0; i--) {
                const p = particles.current[i];
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.2; // gravity
                p.rot += p.vr;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot * Math.PI / 180);
                ctx.fillStyle = p.c;
                ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r);
                ctx.restore();

                if (p.y > h + 50) {
                    particles.current.splice(i, 1);
                }
            }

            if (particles.current.length > 0) {
                animationId.current = requestAnimationFrame(loop);
            }
        };

        if (particles.current.length > 0) loop();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationId.current);
        };
    }, []);

    const spawn = () => {
        const colors = ['#06b6d4', '#8b5cf6', '#10b981', '#f43f5e', '#fbbf24'];
        for (let i = 0; i < 100; i++) {
            particles.current.push({
                x: Math.random() * window.innerWidth,
                y: -20,
                vx: (Math.random() - 0.5) * 10,
                vy: Math.random() * 10 + 5,
                r: Math.random() * 8 + 4,
                c: colors[Math.floor(Math.random() * colors.length)],
                rot: Math.random() * 360,
                vr: (Math.random() - 0.5) * 10
            });
        }
        // Start loop if not running
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const loop = () => {
            if (!ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let active = false;
            for (let i = particles.current.length - 1; i >= 0; i--) {
                const p = particles.current[i];
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.2;
                p.rot += p.vr;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot * Math.PI / 180);
                ctx.fillStyle = p.c;
                ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r);
                ctx.restore();
                if (p.y > canvas.height + 50) particles.current.splice(i, 1);
                else active = true;
            }
            if (active) requestAnimationFrame(loop);
        };
        loop();
    };

    return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-50" />;
}
