import React, { useEffect, useRef } from 'react';

const IronFilings = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        // Grid configuration
        const gridGap = 40; // px
        const lineLength = 12; // px
        const mouse = { x: -1000, y: -1000 };

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const handleMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw grid
            const cols = Math.ceil(canvas.width / gridGap);
            const rows = Math.ceil(canvas.height / gridGap);

            ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)'; // Slate-400 at 15% opacity
            ctx.lineWidth = 1;

            for (let i = 0; i < cols; i++) {
                for (let j = 0; j < rows; j++) {
                    const cx = i * gridGap + gridGap / 2;
                    const cy = j * gridGap + gridGap / 2;

                    // Calculate angle to mouse
                    const dx = mouse.x - cx;
                    const dy = mouse.y - cy;
                    const angle = Math.atan2(dy, dx);

                    // Draw rotated line
                    ctx.save();
                    ctx.translate(cx, cy);
                    ctx.rotate(angle);

                    ctx.beginPath();
                    ctx.moveTo(-lineLength / 2, 0);
                    ctx.lineTo(lineLength / 2, 0);
                    ctx.stroke();

                    ctx.restore();
                }
            }

            animationFrameId = requestAnimationFrame(draw);
        };

        // Init
        resize();
        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', handleMouseMove);
        draw();

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-[-20]"
        />
    );
};

export default IronFilings;
