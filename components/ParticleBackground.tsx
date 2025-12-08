"use client";

import { useEffect, useRef } from "react";

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    opacity: number;
    hexagonProgress: number;
}

export default function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const mouseRef = useRef({ x: 0, y: 0 });
    const animationFrameRef = useRef<number>();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        // Initialize particles with better visibility
        const particleCount = Math.floor((canvas.width * canvas.height) / 12000);
        particlesRef.current = Array.from({ length: particleCount }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8,
            radius: Math.random() * 2.5 + 1.5,
            opacity: Math.random() * 0.4 + 0.5,
            hexagonProgress: 0,
        }));

        // Mouse move handler
        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };
        window.addEventListener("mousemove", handleMouseMove);

        // Find hexagon groups
        const findHexagonGroups = () => {
            const groups: Particle[][] = [];
            const processed = new Set<Particle>();

            particlesRef.current.forEach((particle) => {
                if (processed.has(particle)) return;

                const nearby: Particle[] = [particle];
                particlesRef.current.forEach((other) => {
                    if (other === particle || processed.has(other)) return;
                    const dx = particle.x - other.x;
                    const dy = particle.y - other.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < 120 && nearby.length < 6) {
                        nearby.push(other);
                    }
                });

                if (nearby.length === 6) {
                    groups.push(nearby);
                    nearby.forEach((p) => processed.add(p));
                }
            });

            return groups;
        };

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const hexagonGroups = findHexagonGroups();

            // Update hexagon progress
            particlesRef.current.forEach((particle) => {
                const inHexagon = hexagonGroups.some((group) => group.includes(particle));
                if (inHexagon) {
                    particle.hexagonProgress = Math.min(1, particle.hexagonProgress + 0.02);
                } else {
                    particle.hexagonProgress = Math.max(0, particle.hexagonProgress - 0.02);
                }
            });

            // Draw connections first (behind particles)
            particlesRef.current.forEach((particle, i) => {
                particlesRef.current.forEach((otherParticle, j) => {
                    if (i >= j) return; // Avoid duplicate lines

                    const dx = particle.x - otherParticle.x;
                    const dy = particle.y - otherParticle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 120) {
                        const lineOpacity = 0.6 * (1 - distance / 120);
                        const hexagonFade = Math.max(particle.hexagonProgress, otherParticle.hexagonProgress);

                        ctx.beginPath();
                        ctx.moveTo(particle.x, particle.y);
                        ctx.lineTo(otherParticle.x, otherParticle.y);

                        // Lines fade out as hexagon forms
                        const finalOpacity = lineOpacity * (1 - hexagonFade * 0.7);
                        ctx.strokeStyle = `rgba(230, 30, 43, ${finalOpacity})`;
                        ctx.lineWidth = 1.5;
                        ctx.stroke();
                    }
                });
            });

            // Draw hexagons
            hexagonGroups.forEach((group) => {
                const avgProgress = group.reduce((sum, p) => sum + p.hexagonProgress, 0) / group.length;

                if (avgProgress > 0.1) {
                    // Calculate center
                    const centerX = group.reduce((sum, p) => sum + p.x, 0) / group.length;
                    const centerY = group.reduce((sum, p) => sum + p.y, 0) / group.length;

                    // Draw hexagon
                    ctx.beginPath();
                    group.forEach((particle, i) => {
                        if (i === 0) {
                            ctx.moveTo(particle.x, particle.y);
                        } else {
                            ctx.lineTo(particle.x, particle.y);
                        }
                    });
                    ctx.closePath();

                    // Hexagon appears and then fades
                    const hexOpacity = avgProgress < 0.5
                        ? avgProgress * 1.2
                        : (1 - avgProgress) * 1.2;

                    ctx.strokeStyle = `rgba(230, 30, 43, ${hexOpacity * 0.8})`;
                    ctx.lineWidth = 2;
                    ctx.stroke();

                    ctx.fillStyle = `rgba(230, 30, 43, ${hexOpacity * 0.1})`;
                    ctx.fill();
                }
            });

            // Move and draw particles
            particlesRef.current.forEach((particle) => {
                // Move particle
                particle.x += particle.vx;
                particle.y += particle.vy;

                // Bounce off edges
                if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

                // Mouse interaction
                const dx = mouseRef.current.x - particle.x;
                const dy = mouseRef.current.y - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    particle.x -= dx / distance * 1.5;
                    particle.y -= dy / distance * 1.5;
                }

                // Draw particle with glow effect
                const gradient = ctx.createRadialGradient(
                    particle.x, particle.y, 0,
                    particle.x, particle.y, particle.radius * 2
                );
                gradient.addColorStop(0, `rgba(230, 30, 43, ${particle.opacity})`);
                gradient.addColorStop(1, `rgba(230, 30, 43, 0)`);

                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.radius * 2, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();

                // Draw core
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity * 0.8})`;
                ctx.fill();
            });

            animationFrameRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            window.removeEventListener("mousemove", handleMouseMove);
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
        />
    );
}
