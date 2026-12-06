import { useEffect, useState } from "react";

const createStars = () => {
    const count = Math.floor((window.innerWidth * window.innerHeight) / 10000);
    return Array.from({ length: count }, (_, id) => ({
        id,
        size: Math.random() * 3 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.5 + 0.5,
        animationDuration: Math.random() * 4 + 2,
    }));
};

const createMeteors = () =>
    Array.from({ length: 4 }, (_, id) => ({
        id,
        size: Math.random() * 2 + 1,
        x: Math.random() * 100,
        y: Math.random() * 20,
        delay: Math.random() * 15,
        animationDuration: Math.random() * 3 + 3,
    }));

export const StarBackground = () => {
    const [stars, setStars] = useState(createStars);
    const [meteors] = useState(createMeteors);

    useEffect(() => {
        // Rebuild the star field only once resizing has settled
        let timer;
        const handleResize = () => {
            clearTimeout(timer);
            timer = setTimeout(() => setStars(createStars()), 200);
        };

        window.addEventListener("resize", handleResize);
        return () => {
            clearTimeout(timer);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
            {stars.map((star) => (
                <div
                    key={star.id}
                    className="star animate-pulse-subtle motion-reduce:animate-none"
                    style={{
                        width: star.size + "px",
                        height: star.size + "px",
                        left: star.x + "%",
                        top: star.y + "%",
                        opacity: star.opacity,
                        animationDuration: star.animationDuration + "s",
                    }}
                />
            ))}
            {meteors.map((meteor) => (
                <div
                    key={meteor.id}
                    className="meteor animate-meteor opacity-0 motion-reduce:hidden"
                    style={{
                        width: meteor.size * 50 + "px",
                        height: meteor.size * 2 + "px",
                        left: meteor.x + "%",
                        top: meteor.y + "%",
                        animationDelay: meteor.delay + "s",
                        animationDuration: meteor.animationDuration + "s",
                    }}
                />
            ))}
        </div>
    );
};
