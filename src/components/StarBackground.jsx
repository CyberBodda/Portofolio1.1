import { useEffect, useRef } from "react";
import { useTheme } from "@/hooks/use-theme";

// A twinkling star field with the odd shooting star, drawn on one <canvas>
// instead of hundreds of DOM nodes. It only runs in dark mode (light mode has
// its own gradient background), and visitors who prefer reduced motion get a
// still sky.
const STAR_DENSITY = 1 / 9000; // stars per square pixel
const METEOR_CHANCE = 0.004; // chance per frame that a new meteor appears
const MAX_METEORS = 2;

const createStars = (width, height) =>
    Array.from({ length: Math.floor(width * height * STAR_DENSITY) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.4,
        base: Math.random() * 0.5 + 0.4,
        speed: Math.random() * 0.0015 + 0.0005,
        phase: Math.random() * Math.PI * 2,
        // Mostly white, a few with a violet tint to match the palette
        color: Math.random() < 0.25 ? "196, 181, 253" : "255, 255, 255",
    }));

const createMeteor = (width, height) => ({
    x: Math.random() * width * 0.9 + width * 0.1,
    y: Math.random() * height * 0.3,
    length: Math.random() * 80 + 80,
    speed: Math.random() * 4 + 6,
    life: 1,
});

export const StarBackground = () => {
    const { isDark } = useTheme();
    const canvasRef = useRef(null);

    useEffect(() => {
        if (!isDark) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        let width = 0;
        let height = 0;
        let stars = [];
        let meteors = [];
        let frame = 0;
        let resizeTimer;

        const setup = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            stars = createStars(width, height);
        };

        const draw = (time = 0) => {
            ctx.clearRect(0, 0, width, height);

            for (const s of stars) {
                const twinkle = reduceMotion ? 1 : 0.75 + 0.25 * Math.sin(time * s.speed + s.phase);
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${s.color}, ${s.base * twinkle})`;
                ctx.shadowColor = `rgba(${s.color}, 0.6)`;
                ctx.shadowBlur = s.r * 4;
                ctx.fill();
            }
            ctx.shadowBlur = 0;

            if (reduceMotion) return;

            if (meteors.length < MAX_METEORS && Math.random() < METEOR_CHANCE) {
                meteors.push(createMeteor(width, height));
            }

            // Meteors travel down and to the left, fading as they go
            meteors = meteors.filter((m) => m.life > 0);
            for (const m of meteors) {
                m.x -= m.speed * 0.8;
                m.y += m.speed * 0.6;
                m.life -= 0.012;

                const tailX = m.x + m.length * 0.8;
                const tailY = m.y - m.length * 0.6;
                const gradient = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
                gradient.addColorStop(0, `rgba(255, 255, 255, ${m.life})`);
                gradient.addColorStop(1, "rgba(196, 181, 253, 0)");

                ctx.beginPath();
                ctx.moveTo(m.x, m.y);
                ctx.lineTo(tailX, tailY);
                ctx.strokeStyle = gradient;
                ctx.lineWidth = 1.5;
                ctx.lineCap = "round";
                ctx.stroke();
            }

            frame = requestAnimationFrame(draw);
        };

        const handleResize = () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                cancelAnimationFrame(frame);
                setup();
                draw();
            }, 200);
        };

        setup();
        draw();
        window.addEventListener("resize", handleResize);

        return () => {
            cancelAnimationFrame(frame);
            clearTimeout(resizeTimer);
            window.removeEventListener("resize", handleResize);
        };
    }, [isDark]);

    if (!isDark) return null;

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full pointer-events-none z-0"
            aria-hidden="true"
        />
    );
};
