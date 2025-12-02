import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export const fadeInUp = (element: string | Element, delay: number = 0) => {
    return gsap.from(element, {
        y: 60,
        opacity: 0,
        duration: 1,
        delay,
        ease: "power3.out",
        clearProps: "all",
    });
};

export const fadeIn = (element: string | Element, delay: number = 0) => {
    return gsap.from(element, {
        opacity: 0,
        duration: 1,
        delay,
        ease: "power2.out",
        clearProps: "all",
    });
};

export const scaleIn = (element: string | Element, delay: number = 0) => {
    return gsap.from(element, {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        delay,
        ease: "back.out(1.7)",
        clearProps: "all",
    });
};

export const staggerFadeInUp = (elements: string | Element[], staggerDelay: number = 0.1) => {
    return gsap.from(elements, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: staggerDelay,
        ease: "power3.out",
        clearProps: "all",
    });
};

export const scrollTriggerFadeIn = (element: string | Element) => {
    return gsap.from(element, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
        scrollTrigger: {
            trigger: element,
            start: "top 90%",
            toggleActions: "play none none reverse",
        },
    });
};

export const scrollTriggerStagger = (elements: string | Element[], staggerDelay: number = 0.1) => {
    return gsap.from(elements, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: staggerDelay,
        ease: "power3.out",
        clearProps: "all",
        scrollTrigger: {
            trigger: elements,
            start: "top 95%",
            toggleActions: "play none none reverse",
        },
    });
};

export { gsap, ScrollTrigger };
