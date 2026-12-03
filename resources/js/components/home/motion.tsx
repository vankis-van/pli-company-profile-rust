import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { animate, inView, stagger } from 'motion';
import { type ReactNode, useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A section heading whose words rise in one by one; the `accent` word is drawn in orange. */
/** Split an editable heading into words, colouring the one written in (brackets) and drawing → as an arrow. */
export function headingProps(title: string | null): { words: ReactNode[]; accent?: number } {
    const words = (title ?? '').split(/\s+/).filter(Boolean);
    const accent = words.findIndex((word) => word.includes('('));
    return {
        accent: accent === -1 ? undefined : accent,
        words: words.map((word, i) =>
            word === '→' ? (
                <span className="mx-1.5 inline-flex items-center align-middle text-orange" key={i}>
                    <svg
                        width={44}
                        height={44}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                    </svg>
                </span>
            ) : (
                word
            ),
        ),
    };
}

export function SplitHeading({
    words,
    accent,
    className = '',
    accentClass = 'text-orange',
}: {
    words: ReactNode[];
    accent?: number;
    className?: string;
    accentClass?: string;
}) {
    return (
        <h2
            className={`split m-0 text-[clamp(36px,4.6vw,52px)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance ${className}`}
        >
            {words.map((word, i) => (
                <span key={i}>
                    <span className={`w ${i === accent ? accentClass : ''}`}>{word}</span>
                    {i < words.length - 1 && ' '}
                </span>
            ))}
        </h2>
    );
}

/** Smooth scrolling, word-by-word headings, the Markets photo reveal, and card entrances. */
export function useSiteMotion() {
    useEffect(() => {
        if (prefersReducedMotion()) return;

        const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
        lenis.on('scroll', () => ScrollTrigger.update());
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const onAnchor = (event: MouseEvent) => {
            const link = (event.target as Element).closest?.('a[href^="#"]');
            const target = link && document.getElementById(link.getAttribute('href')!.slice(1));
            if (!target) return;
            event.preventDefault();
            lenis.scrollTo(target, { offset: -72, duration: 1.2 });
        };
        document.addEventListener('click', onAnchor);

        const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>('h2.split').forEach((heading) => {
                gsap.fromTo(
                    heading.querySelectorAll('.w'),
                    { opacity: 0, yPercent: 55, filter: 'blur(6px)' },
                    {
                        opacity: 1,
                        yPercent: 0,
                        filter: 'blur(0px)',
                        duration: 0.8,
                        ease: 'power3.out',
                        stagger: 0.07,
                        scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
                    },
                );
            });

            const frame = document.getElementById('segFrame');
            const image = document.getElementById('segImg');
            if (frame && image) {
                gsap.timeline({ scrollTrigger: { trigger: frame, start: 'top 85%', once: true } })
                    .fromTo(
                        frame,
                        { clipPath: 'inset(18% 8% 0% 8% round 20px)', y: 60, opacity: 0 },
                        {
                            clipPath: 'inset(0% 0% 0% 0% round 20px)',
                            y: 0,
                            opacity: 1,
                            duration: 1.2,
                            ease: 'expo.out',
                        },
                    )
                    .fromTo(image, { scale: 1.3 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0);
            }
        });

        const cards = Array.from(document.querySelectorAll<HTMLElement>('.card, .card-n, #facilities figure'));
        const groups = [...new Set(cards.map((card) => card.parentElement!))];
        const lift = (card: HTMLElement, y: number, scale: number) => () =>
            animate(card, { y, scale }, { type: 'spring', stiffness: 320, damping: 22 });
        const cleanups = cards.map((card) => {
            animate(card, { opacity: 0, y: 32 }, { duration: 0 });
            const enter = lift(card, -6, 1.015);
            const leave = lift(card, 0, 1);
            card.addEventListener('pointerenter', enter);
            card.addEventListener('pointerleave', leave);
            return () => {
                card.removeEventListener('pointerenter', enter);
                card.removeEventListener('pointerleave', leave);
            };
        });
        const stops = groups.map((group) =>
            inView(
                group,
                () => {
                    animate(
                        cards.filter((card) => card.parentElement === group),
                        { opacity: [0, 1], y: [32, 0] },
                        { duration: 0.7, delay: stagger(0.08), ease: [0.22, 1, 0.36, 1] },
                    );
                },
                { amount: 0.15 },
            ),
        );

        ScrollTrigger.refresh();

        return () => {
            document.removeEventListener('click', onAnchor);
            gsap.ticker.remove(tick);
            lenis.destroy();
            ctx.revert();
            stops.forEach((stop) => stop());
            cleanups.forEach((cleanup) => cleanup());
        };
    }, []);
}
