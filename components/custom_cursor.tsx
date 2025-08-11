'use client';

import { useEffect, useRef, useState } from "react";

const CustomCursor = () => {
    const cursorRef = useRef<HTMLImageElement>(null);
    const mousePos = useRef({ x: 0, y: 0 });
    const pos = useRef({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const cursorSize = 32;

    useEffect(() => {
        const onMouseMove = (e: MouseEvent) => {
            mousePos.current = { x: e.clientX, y: e.clientY };
        };

        // Detect if mouse is over an element with class "hover-dice"
        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest(".hover-dice")) {
                setIsHovering(true);
            }
        };

        const onMouseOut = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest(".hover-dice")) {
                setIsHovering(false);
            }
        };

        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mouseover", onMouseOver);
        window.addEventListener("mouseout", onMouseOut);

        let animationFrameId: number;

        const animate = () => {
            pos.current.x += (mousePos.current.x - pos.current.x) * 0.15;
            pos.current.y += (mousePos.current.y - pos.current.y) * 0.15;

            if (cursorRef.current) {
                // Apply transform with dice-roll animation if hovering
                const baseX = pos.current.x - cursorSize / 2;
                const baseY = pos.current.y - cursorSize / 2;

                if (isHovering) {
                    // Animate: move up by 10px and rotate (dice roll)
                    cursorRef.current.style.transform = `translate3d(${baseX}px, ${
                        baseY - 10
                    }px, 0) rotate(360deg)`;
                    cursorRef.current.style.transition = "transform 0.6s ease";
                } else {
                    // Normal position
                    cursorRef.current.style.transform = `translate3d(${baseX}px, ${baseY}px, 0) rotate(0deg)`;
                    cursorRef.current.style.transition = "transform 0.15s ease";
                }
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("mouseover", onMouseOver);
            window.removeEventListener("mouseout", onMouseOut);
            cancelAnimationFrame(animationFrameId);
        };
    }, [isHovering]);

    return (
        <img
            ref={cursorRef}
            src="/cursor.png"
            alt="custom cursor"
            draggable={false}
            style={{
                position: "fixed",
                top: 0,
                left:30,
                width: cursorSize,
                height: cursorSize,
                pointerEvents: "none",
                zIndex: 9999,
                userSelect: "none",
                willChange: "transform",
            }}
        />
    );
};

export default CustomCursor;
