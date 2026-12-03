import { gsap } from 'gsap';
import { useEffect, useRef, useState } from 'react';

import ProcessScene from './ProcessScene';
import { headingProps, prefersReducedMotion, SplitHeading } from './motion';

const defaultSteps = [
    { title: 'Berth', content: 'Tankers discharge at our jetty.' },
    { title: 'Store', content: '14 segregated base oil tanks.' },
    { title: 'Blend & fill', content: 'Weighed, sealed, lab-tested.' },
];

type Step = { title: string; content: string | null };

/** The three scenes are drawn for berth, store and fill, so only the first three steps are shown. */
export default function ProcessSection({ title, steps: edited }: { title: string | null; steps: Step[] }) {
    const steps = (edited.length > 0 ? edited : defaultSteps).slice(0, 3);
    const [step, setStep] = useState(0);
    const section = useRef<HTMLElement>(null);
    const bars = useRef<(HTMLElement | null)[]>([]);
    const visible = useRef(false);
    const pendingAdvance = useRef(false);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const el = section.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                visible.current = entry.isIntersecting;
                if (!entry.isIntersecting) return;
                setStarted(true);
                if (pendingAdvance.current) {
                    pendingAdvance.current = false;
                    setStep((s) => (s + 1) % steps.length);
                }
            },
            { threshold: 0.35 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        if (!started || prefersReducedMotion()) return;
        const ctx = gsap.context(() => {
            const timeline = playScene(step);
            bars.current.forEach((bar) => bar && gsap.set(bar, { scaleX: 0 }));
            gsap.fromTo(
                bars.current[step],
                { scaleX: 0 },
                {
                    scaleX: 1,
                    duration: Math.max(timeline.duration() + 1.6, 5),
                    ease: 'none',
                    onComplete: () => {
                        if (visible.current) setStep((step + 1) % steps.length);
                        else pendingAdvance.current = true;
                    },
                },
            );
        }, section);
        return () => ctx.revert();
    }, [step, started]);

    return (
        <section id="journey" ref={section} className="px-6 pt-20 sm:pt-30">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-14 gap-y-10 rounded-[20px] bg-mist px-12 py-14 max-sm:px-4 max-sm:py-8">
                <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-8">
                    <SplitHeading {...headingProps(title ?? 'Berth, store, (fill)')} />
                    <div role="group" aria-label="Terminal steps" className="flex flex-col gap-1.5">
                        {steps.map((s, i) => (
                            <button
                                key={i}
                                type="button"
                                aria-pressed={step === i}
                                onClick={() => setStep(i)}
                                className={`relative flex w-full cursor-pointer items-start gap-4 overflow-hidden rounded-[14px] px-[18px] py-4 text-left transition-[background,box-shadow,opacity] duration-400 ${
                                    step === i
                                        ? 'bg-white shadow-[0_1px_2px_rgba(7,31,64,.06),0_4px_16px_rgba(7,31,64,.06)]'
                                        : 'bg-transparent opacity-60'
                                }`}
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute right-[18px] bottom-0 left-[18px] h-0.5 overflow-hidden rounded-sm"
                                >
                                    <i
                                        ref={(el) => {
                                            bars.current[i] = el;
                                        }}
                                        className="block h-full origin-left scale-x-0 bg-orange"
                                    />
                                </span>
                                <span className="min-w-[22px] text-[13px] font-semibold text-orange">0{i + 1}</span>
                                <span className="min-w-0">
                                    <span className="block text-lg font-semibold text-navy">{s.title}</span>
                                    <span className="mt-0.5 block text-[15px] text-slate">{s.content}</span>
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
                <div className="min-w-0 flex-[1.6_1_560px]">
                    <ProcessScene active={step} />
                </div>
            </div>
        </section>
    );
}

/** Builds the entry animation for scene `n` and starts its ambient loops; gsap.context reverts both. */
function playScene(n: number) {
    const tl = gsap.timeline();
    const origin = '380 260';
    tl.fromTo(
        `#sc${n + 1}`,
        { scale: 1.07, svgOrigin: origin },
        { scale: 1, svgOrigin: origin, duration: 1.4, ease: 'expo.out' },
        0,
    );
    const loop = (target: gsap.TweenTarget, from: gsap.TweenVars | null, to: gsap.TweenVars) =>
        from ? gsap.fromTo(target, from, { repeat: -1, ...to }) : gsap.to(target, { repeat: -1, ...to });
    const sway = { yoyo: true, ease: 'sine.inOut' };

    if (n === 0) {
        tl.fromTo('#ship', { x: -560 }, { x: 0, duration: 2.8, ease: 'power3.out' }, 0.1).fromTo(
            '#couple',
            { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' },
            { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(3)' },
            3.1,
        );
        loop('#ship', { y: -2 }, { y: 2, duration: 1.6, ...sway });
        loop('#waves', { x: 0 }, { x: -60, duration: 6, ...sway });
        loop('#cl1a', { x: -30 }, { x: 40, duration: 14, ...sway });
        loop('#cl1b', { x: 20 }, { x: -50, duration: 18, ...sway });
        loop('#beacon', null, { opacity: 0.2, duration: 0.6, yoyo: true, ease: 'steps(1)' });
        loop('#couple', null, { opacity: 0.45, duration: 0.8, delay: 3.6, ...sway });
    } else if (n === 1) {
        const levels = gsap.utils.toArray<SVGRectElement>('#sc2 .lvl');
        tl.fromTo(
            '#tanksBack .tk',
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: 'expo.out' },
            0.05,
        ).fromTo(
            '#tanksFront .tk',
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, stagger: 0.07, ease: 'expo.out' },
            0.2,
        );
        levels.forEach((r, i) => {
            r.dataset.y ??= r.getAttribute('y') ?? '0';
            r.dataset.h ??= r.getAttribute('height') ?? '0';
            const y = Number(r.dataset.y);
            const h = Number(r.dataset.h);
            tl.fromTo(
                r,
                { attr: { y: Number(r.dataset.b), height: 0 } },
                { attr: { y, height: h }, duration: 1.1, ease: 'power3.out' },
                0.8 + i * 0.09,
            );
            loop(r, null, {
                attr: { y: y - 4, height: h + 4 },
                duration: 2 + (i % 4) * 0.35,
                delay: 3.3 + (i % 5) * 0.2,
                ...sway,
            });
        });
        tl.to('#pipeFlow', { opacity: 0.9, duration: 0.4 }, 0.6);
        loop('#pipeFlow', { strokeDashoffset: 0 }, { strokeDashoffset: -104, duration: 1.6, ease: 'none' });
        loop('#cl2a', { x: -20 }, { x: 50, duration: 16, ...sway });
        loop('#cl2b', { x: 30 }, { x: -40, duration: 20, ...sway });
    } else {
        tl.fromTo('#palletFG', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out' }, 0.15)
            .fromTo('#smallPacks', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out' }, 0.25)
            .fromTo(
                '#smallPacks .pk',
                { y: -16, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'back.out(2)' },
                0.45,
            )
            .fromTo('#drumR', { x: -224 }, { x: 0, duration: 1.2, ease: 'power3.inOut' }, 0.2)
            .fromTo('#drumC', { x: -186 }, { x: 0, duration: 1.2, ease: 'power3.inOut' }, 0.2)
            .fromTo('#drumL', { x: -260 }, { x: 0, duration: 1.2, ease: 'power3.inOut' }, 0.2)
            .fromTo(
                '#conv',
                { strokeDashoffset: 0 },
                { strokeDashoffset: -224, duration: 1.2, ease: 'power3.inOut' },
                0.2,
            )
            .set('#lbl', { opacity: 0 }, 0)
            .set('#tick', { opacity: 0, scale: 0.3, svgOrigin: '438 292' }, 0)
            .fromTo('#nozzle', { y: -44 }, { y: 0, duration: 0.7, ease: 'expo.out' }, 1.5)
            .fromTo(
                '#flow',
                { opacity: 0.25 },
                { opacity: 1, duration: 0.25, repeat: 7, yoyo: true, ease: 'sine.inOut' },
                2.1,
            )
            .fromTo('#drumC', { y: 0 }, { y: 1.5, duration: 0.1, repeat: 19, yoyo: true, ease: 'sine.inOut' }, 2.1)
            .to('#flow', { opacity: 0.25, duration: 0.2 }, 4.2)
            .to('#nozzle', { y: -44, duration: 0.6, ease: 'power3.in' }, 4.3)
            .fromTo('#lbl', { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(2)' }, 4.8)
            .to('#tick', { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2.5)' }, 5.2)
            .fromTo(
                '#hmiBar',
                { attr: { width: 0 }, fill: '#FF8E68' },
                { attr: { width: 104 }, duration: 2.1, ease: 'none' },
                2.1,
            )
            .to('#hmiBar', { fill: '#2BB673', duration: 0.3 }, 4.2);
        loop(
            '#hmiLine',
            { strokeDasharray: 110, strokeDashoffset: 110 },
            { strokeDashoffset: -110, duration: 2.6, ease: 'none' },
        );
        loop('#hmiDot', null, { opacity: 0.2, duration: 0.5, yoyo: true, ease: 'steps(1)' });
        loop('#tick', null, { scale: 1.12, svgOrigin: '438 292', duration: 0.9, delay: 5.8, ...sway });
    }
    return tl;
}
