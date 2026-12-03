import { Head } from '@inertiajs/react';
import { gsap } from 'gsap';
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';

import LocationMap from '../components/home/LocationMap';
import { headingProps, prefersReducedMotion, SplitHeading, useSiteMotion } from '../components/home/motion';
import ProcessSection from '../components/home/ProcessSection';
import hero from '../../images/pli/hero.jpg';
import logo from '../../images/pli/logo.png';
import repsol from '../../images/pli/brands/repsol.png';
import type { Block, Section, SectionKey } from '../types/content';

const nav = [
    ['#services', 'Services'],
    ['#journey', 'Our Process'],
    ['#profile', 'Markets'],
    ['#facilities', 'Facilities'],
    ['#location', 'Location'],
];

type Content = Omit<Section, 'blocks'> & { blocks: Block[] };

/** Look up a module's content, falling back to an empty one so the page still renders before seeding. */
function contentFor(sections: Section[]) {
    return (key: SectionKey): Content => {
        const section = sections.find((s) => s.key === key);
        return {
            id: 0,
            key,
            position: 0,
            name: key,
            title: null,
            content: null,
            image: null,
            url: null,
            ...section,
            blocks: section?.blocks ?? [],
        };
    };
}

function Heading({ title, ...props }: { title: string | null } & Omit<Parameters<typeof SplitHeading>[0], 'words'>) {
    return <SplitHeading {...headingProps(title)} {...props} />;
}

/** Wrap content in a link only when the editor gave it one. */
function MaybeLink({ href, className, children }: { href: string | null; className?: string; children: ReactNode }) {
    if (!href) return <div className={className}>{children}</div>;
    const external = /^https?:/.test(href);
    return (
        <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
            {children}
        </a>
    );
}

const numberIcons = [<DatabaseIcon key="d" />, <GaugeIcon key="g" />, <AnchorIcon key="a" />, <ScanIcon key="s" />];

const serviceIcons = [
    <FlaskIcon key="flask" />,
    <DatabaseIcon key="db" layered />,
    <AnchorIcon key="anchor" />,
    <DrumIcon key="drum" />,
    <PackageIcon key="package" />,
    <TruckIcon key="truck" />,
    <TestTubeIcon key="tube" />,
    <GaugeIcon key="gauge" />,
];

const marketIcons = [
    <CarIcon key="car" />,
    <FactoryIcon key="factory" />,
    <AnchorIcon key="anchor" size={18} />,
    <WrenchIcon key="wrench" />,
];

export default function Home({ sections }: { sections: Section[] }) {
    useSiteMotion();
    const content = contentFor(sections);
    const process = content('process');
    const location = content('location');

    return (
        <>
            <Head title="Lube-oil blending and bulk liquid storage" />
            <div className="relative flex w-full flex-col bg-white text-navy">
                <Intro />
                <Header />
                <Hero section={content('hero')} />
                <Numbers section={content('numbers')} />
                <Services section={content('services')} />
                <ProcessSection title={process.title} steps={process.blocks} />
                <Markets section={content('markets')} />
                <Facilities section={content('facilities')} />
                <Brands section={content('brands')} />
                <section id="location" className="px-6 pt-20 sm:pt-30">
                    <div className="mx-auto flex max-w-7xl flex-col gap-10">
                        <Heading title={location.title} className="max-w-[760px]" />
                        <LocationMap pins={location.blocks} />
                    </div>
                </section>
                <Contact section={content('contact')} />
                <Footer />
            </div>
        </>
    );
}

function Intro() {
    const intro = useRef<HTMLDivElement>(null);
    const mark = useRef<HTMLImageElement>(null);
    const bar = useRef<HTMLSpanElement>(null);

    // Once loading finishes, fly the intro logo into the nav bar's logo slot and fade the white screen away.
    useEffect(() => {
        const navLogo = document.getElementById('navLogo');
        const screen = intro.current;
        if (!screen || !mark.current || !navLogo || prefersReducedMotion()) {
            if (screen) screen.style.display = 'none';
            return;
        }
        const flying = mark.current;
        gsap.set(navLogo, { opacity: 0 });

        const tl = gsap.timeline({ delay: 1.8 });
        tl.to(bar.current, { opacity: 0, duration: 0.3, ease: 'power1.out' })
            .add(() => {
                const from = flying.getBoundingClientRect();
                const to = navLogo.getBoundingClientRect();
                gsap.to(flying, {
                    x: to.left - from.left,
                    y: to.top - from.top,
                    scale: to.height / from.height,
                    transformOrigin: '0 0',
                    duration: 1.1,
                    ease: 'power3.inOut',
                });
            })
            .to(screen, { backgroundColor: 'rgba(255,255,255,0)', duration: 0.9, ease: 'power2.inOut' }, '<0.2')
            .set(navLogo, { opacity: 1 }, '>0.1')
            .set(screen, { display: 'none' });

        return () => {
            tl.kill();
            gsap.set(navLogo, { opacity: 1 });
        };
    }, []);

    return (
        <div ref={intro} className="intro" aria-hidden="true">
            <div className="intro-in">
                <img ref={mark} src={logo} alt="" className="block h-18 w-auto" />
                <span ref={bar} className="intro-bar">
                    <i />
                </span>
            </div>
        </div>
    );
}

function Header() {
    const header = useRef<HTMLElement>(null);

    // The hero fills the viewport below the header, whose height changes as the nav wraps.
    useEffect(() => {
        const el = header.current;
        if (!el) return;
        const observer = new ResizeObserver(() =>
            document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`),
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header ref={header} className="sticky top-0 z-10 bg-white/80 px-6 py-3.5 backdrop-blur-[14px]">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
                <a href="#top" aria-label="PLI home" className="block">
                    <img id="navLogo" src={logo} alt="PLI" className="block h-10 w-auto" />
                </a>
                <nav
                    aria-label="Main"
                    className="hidden items-center gap-0.5 rounded-full bg-mist p-1 text-[15px] font-medium lg:flex"
                >
                    {nav.map(([href, label]) => (
                        <a key={href} href={href} className="inline-flex min-h-10 items-center rounded-full px-4">
                            {label}
                        </a>
                    ))}
                </nav>
                <div className="flex items-center gap-2">
                    <span className="max-sm:hidden">
                        <Pill href="#contact" variant="dark">
                            Contact us
                            <ArrowIcon />
                        </Pill>
                    </span>
                    <button
                        type="button"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                        aria-controls="mobileMenu"
                        onClick={() => setMenuOpen((open) => !open)}
                        data-open={menuOpen}
                        className="menu-btn flex size-11 cursor-pointer items-center justify-center rounded-full bg-mist text-navy lg:hidden"
                    >
                        <span aria-hidden="true" className="menu-icon">
                            <i />
                            <i />
                            <i />
                        </span>
                    </button>
                </div>
            </div>
            <nav
                id="mobileMenu"
                aria-label="Mobile"
                data-open={menuOpen}
                className="mobile-menu absolute inset-x-0 top-full border-t border-line bg-white px-6 pt-2 pb-6 shadow-[0_16px_32px_rgba(7,31,64,.08)] lg:hidden"
            >
                <div className="mx-auto flex max-w-7xl flex-col">
                    {[...nav, ['#contact', 'Contact us']].map(([href, label], i) => (
                        <a
                            key={href}
                            href={href}
                            onClick={() => setMenuOpen(false)}
                            style={{ '--i': i } as CSSProperties}
                            className="flex min-h-12 items-center border-b border-line text-lg font-medium"
                        >
                            {label}
                        </a>
                    ))}
                </div>
            </nav>
        </header>
    );
}

function Hero({ section }: { section: Content }) {
    const marquee = section.blocks.map((block) => block.title);

    return (
        <section id="top">
            <div className="relative flex min-h-[calc(100svh-var(--header-h))] w-full items-end overflow-hidden bg-navy">
                <img
                    className="hero-img absolute inset-0 block size-full object-cover"
                    src={section.image ?? hero}
                    alt="Blue pipework and yellow valve wheels at the PLI terminal"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,31,64,.1)_0%,rgba(7,31,64,.25)_45%,rgba(7,31,64,.85)_100%)]"
                />
                <div className="relative z-[1] flex w-full flex-wrap items-end justify-between gap-x-12 gap-y-8 p-14 max-sm:p-6">
                    <div className="flex min-w-0 flex-[1_1_560px] flex-col items-start gap-5">
                        {section.title && (
                            <span className="rv rv-1 inline-flex items-center gap-2 rounded-full bg-white/16 py-1.5 pr-3.5 pl-2 text-sm font-medium text-white backdrop-blur-[10px]">
                                <span className="block h-[22px] w-[31px] flex-none overflow-hidden">
                                    <img src={repsol} alt="Repsol" className="block h-[22px] w-auto max-w-none" />
                                </span>
                                {section.title}
                            </span>
                        )}
                    </div>
                    <div className="rv rv-3 flex min-w-0 flex-[0_1_360px] flex-col items-start gap-5">
                        {section.content && (
                            <p className="m-0 text-lg leading-normal text-[#D6E2F2]">{section.content}</p>
                        )}
                        <div className="flex flex-wrap gap-2.5">
                            <Pill href={section.url ?? '#services'} variant="orange" large>
                                Explore services
                                <ArrowIcon />
                            </Pill>
                            <Pill href="#journey" variant="glass" large>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <polygon points="6 3 20 12 6 21 6 3" />
                                </svg>
                                Our Process
                            </Pill>
                        </div>
                    </div>
                </div>
            </div>

            {marquee.length > 0 && (
                <div className="mq mt-12 w-full" aria-hidden="true">
                    <div className="mq-track">
                        {[...marquee, ...marquee].map((word, i) => (
                            <span
                                key={i}
                                className="inline-flex items-center gap-3.5 px-[22px] text-[28px] font-medium tracking-[-0.02em] whitespace-nowrap text-[#B0B7C3]"
                            >
                                <span className="size-2 rounded-full bg-orange" />
                                {word}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}

function Numbers({ section }: { section: Content }) {
    return (
        <section className="px-6 pt-6">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 lg:grid-cols-4">
                {section.blocks.map((block, i) => {
                    const [value, unit] = splitUnit(block.title);
                    return (
                        <div
                            key={block.id}
                            className="card-n flex flex-col gap-7 rounded-2xl bg-mist p-7 max-sm:gap-5 max-sm:p-5"
                        >
                            <span className="text-blue">{numberIcons[i % numberIcons.length]}</span>
                            <div>
                                <p className="m-0 text-[clamp(28px,7.5vw,52px)] leading-[1.05] font-semibold tracking-[-0.04em]">
                                    {value}
                                    {unit && <span className="text-[0.54em] text-slate"> {unit}</span>}
                                </p>
                                {block.content && <p className="mt-1.5 mb-0 text-[15px] text-slate">{block.content}</p>}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

/** “17,000 t” → ["17,000", "t"], so the unit can be set smaller. */
function splitUnit(figure: string): [string, string | undefined] {
    const match = /^(.*\d\S*)\s+(\S+)$/.exec(figure);
    return match ? [match[1], match[2]] : [figure, undefined];
}

function Services({ section }: { section: Content }) {
    return (
        <section id="services" className="px-6 pt-20 sm:pt-30">
            <div className="mx-auto flex max-w-7xl flex-col gap-12">
                <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
                    <Heading title={section.title} className="min-w-0 flex-[1_1_520px]" />
                    <div className="flex min-w-0 flex-[0_1_380px] flex-col items-start gap-5">
                        {section.content && (
                            <p className="m-0 text-[17px] leading-normal text-slate">{section.content}</p>
                        )}
                        {section.url && (
                            <Pill href={section.url} variant="dark">
                                Discuss a requirement
                                <ArrowIcon />
                            </Pill>
                        )}
                    </div>
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-3">
                    {section.blocks.map((block, i) => (
                        <MaybeLink
                            key={block.id}
                            href={block.url}
                            className="card flex min-h-45 flex-col justify-between gap-8 rounded-2xl bg-mist p-6 hover:text-navy max-sm:min-h-0 max-sm:gap-5 max-sm:p-5"
                        >
                            <div className="flex items-start justify-between">
                                <span className="flex size-12 items-center justify-center overflow-hidden rounded-xl bg-white text-blue">
                                    {block.image ? (
                                        <img src={block.image} alt="" className="block size-7 object-contain" />
                                    ) : (
                                        serviceIcons[i % serviceIcons.length]
                                    )}
                                </span>
                                <span className="text-[13px] font-medium text-slate">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                            </div>
                            <div>
                                <h3 className="m-0 text-xl font-semibold tracking-[-0.01em]">{block.title}</h3>
                                {block.content && (
                                    <p className="mt-1 mb-0 text-[15px] leading-[1.45] text-slate">{block.content}</p>
                                )}
                            </div>
                        </MaybeLink>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Markets({ section }: { section: Content }) {
    const markets = section.blocks;
    const [active, setActive] = useState(Math.min(1, Math.max(markets.length - 1, 0)));
    const [direction, setDirection] = useState(0);

    useEffect(() => {
        if (direction === 0 || prefersReducedMotion()) return;
        const image = document.getElementById('segImg');
        const desc = document.getElementById('segDesc');
        gsap.killTweensOf([image, desc]);
        gsap.fromTo(
            image,
            {
                clipPath: direction > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
                scale: 1.12,
                filter: 'brightness(1.15)',
            },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, filter: 'brightness(1)', duration: 1, ease: 'expo.out' },
        );
        gsap.fromTo(
            desc,
            { opacity: 0, y: 12, filter: 'blur(4px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out', delay: 0.1 },
        );
    }, [active, direction]);

    const pick = (i: number) => {
        if (i === active) return;
        setDirection(i > active ? 1 : -1);
        setActive(i);
    };
    const market = markets[active];
    if (!market) return null;

    return (
        <section id="profile" className="px-6 pt-20 sm:pt-30">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-7 text-center">
                <Heading title={section.title} className="max-w-[900px]" />
                <div
                    role="group"
                    aria-label="Market segments"
                    className="flex flex-wrap justify-center gap-1 rounded-[28px] bg-mist p-1"
                >
                    {markets.map((m, i) => (
                        <button
                            key={m.id}
                            type="button"
                            aria-pressed={active === i}
                            onClick={() => pick(i)}
                            className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-[18px] text-[15px] font-medium transition-colors ${
                                active === i ? 'bg-navy text-white' : 'bg-transparent text-[#3A414D] hover:bg-line'
                            }`}
                        >
                            {marketIcons[i % marketIcons.length]}
                            {m.title}
                        </button>
                    ))}
                </div>
                <p id="segDesc" className="m-0 min-h-[26px] max-w-[520px] text-[17px] leading-normal text-slate">
                    {market.content}
                </p>
                <div
                    id="segFrame"
                    className="aspect-[16/7] w-full overflow-hidden rounded-[20px] bg-mist max-sm:aspect-[4/3]"
                >
                    <MaybeLink href={market.url} className="block size-full">
                        {market.image && (
                            <img
                                id="segImg"
                                src={market.image}
                                alt={market.title}
                                className="block size-full object-cover"
                            />
                        )}
                    </MaybeLink>
                </div>
            </div>
        </section>
    );
}

function Facilities({ section }: { section: Content }) {
    return (
        <section id="facilities" className="px-6 pt-20 sm:pt-30">
            <div className="mx-auto flex max-w-7xl flex-col gap-12">
                <Heading title={section.title} className="max-w-[760px]" />
                <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-3">
                    {section.blocks.map((block) => (
                        <MaybeLink key={block.id} href={block.url} className="flex hover:text-navy">
                            <figure className="m-0 flex w-full flex-col rounded-2xl bg-mist p-2">
                                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-line">
                                    {block.image && (
                                        <img
                                            src={block.image}
                                            alt={block.title}
                                            className="block size-full object-cover"
                                        />
                                    )}
                                </div>
                                <figcaption className="flex items-baseline justify-between gap-3 px-3 pt-3.5 pb-2.5">
                                    <span className="text-[17px] font-semibold">{block.title}</span>
                                    {block.content && <span className="text-sm text-slate">{block.content}</span>}
                                </figcaption>
                            </figure>
                        </MaybeLink>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Brands({ section }: { section: Content }) {
    return (
        <section className="px-6 pt-16 sm:pt-24">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-7">
                {section.title && <p className="m-0 text-[15px] font-medium text-slate">{section.title}</p>}
                <div className="brand flex flex-wrap items-center justify-center gap-x-14 gap-y-6">
                    {section.blocks.map(
                        (block) =>
                            block.image && (
                                <MaybeLink key={block.id} href={block.url} className="block">
                                    <img
                                        src={block.image}
                                        alt={block.title}
                                        className="block h-11 w-auto max-w-[110px] object-contain"
                                    />
                                </MaybeLink>
                            ),
                    )}
                </div>
            </div>
        </section>
    );
}

function Contact({ section }: { section: Content }) {
    const { words, accent } = headingProps(section.title);
    return (
        <section id="contact" className="px-6 pt-20 pb-6 sm:pt-30">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-7 rounded-[20px] bg-navy px-12 py-22 text-center text-white max-sm:px-6">
                <SplitHeading
                    words={words}
                    accent={accent}
                    accentClass="text-[#FF8E68]"
                    className="max-w-[900px] !text-[clamp(40px,5.5vw,72px)] !leading-[1.05] !tracking-[-0.04em]"
                />
                {section.content && <p className="m-0 text-[17px] text-[#B9C4D6]">{section.content}</p>}
                <div className="flex flex-wrap justify-center gap-2.5">
                    <Pill href={section.url ?? 'mailto:enquiry@pli-corp.com'} variant="orange" large>
                        <MailIcon />
                        Send an enquiry
                    </Pill>
                    <Pill href="tel:+622545750555" variant="outline" large>
                        <PhoneIcon />
                        Call the plant
                    </Pill>
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="px-6 pt-12 pb-8">
            <div className="mx-auto flex max-w-7xl flex-col gap-12">
                <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-8">
                    <div className="flex flex-col gap-3.5">
                        <img src={logo} alt="PLI" className="block h-10 w-auto self-start" />
                        <a href="mailto:enquiry@pli-corp.com" className="text-lg font-medium">
                            enquiry@pli-corp.com
                        </a>
                    </div>
                    <Address
                        title="Plant & terminal"
                        lines="Jl. Raya Bojonegara Km. 6, Cilegon, Banten"
                        phone="+62 254 575 0555"
                    />
                    <Address
                        title="Jakarta office"
                        lines="Jl. Kapuk Kamal Raya No. 23 B, Jakarta Utara 14470"
                        phone="+62 21 555 3702"
                    />
                    <nav aria-label="Footer" className="flex flex-col gap-0.5 text-[15px]">
                        <p className="mt-0 mb-1 text-[13px] font-medium text-slate">Pages</p>
                        {[...nav.filter(([href]) => href !== '#profile'), ['#contact', 'Contact']].map(
                            ([href, label]) => (
                                <a key={href} href={href} className="py-1">
                                    {label}
                                </a>
                            ),
                        )}
                    </nav>
                </div>
                <div className="flex flex-wrap justify-between gap-3 border-t border-line pt-5 text-[13px] text-slate">
                    <span>© 2026 PT Pacific Lubritama Indonesia</span>
                    <span>A member of the Repsol group</span>
                </div>
            </div>
        </footer>
    );
}

function Address({ title, lines, phone }: { title: string; lines: string; phone: string }) {
    return (
        <div className="flex flex-col gap-2 text-[15px]">
            <p className="mt-0 mb-1 text-[13px] font-medium text-slate">{title}</p>
            <p className="m-0 leading-normal">{lines}</p>
            <a href={`tel:${phone.replace(/\s/g, '')}`} className="text-blue">
                {phone}
            </a>
        </div>
    );
}

const pillVariants = {
    dark: 'pill-dark bg-navy text-white',
    orange: 'pill-orange bg-orange text-navy',
    glass: 'bg-white/16 text-white backdrop-blur-[10px] hover:bg-white/24',
    outline: 'border border-white/28 text-white hover:bg-white/10',
};

function Pill({
    href,
    variant,
    large = false,
    children,
}: {
    href: string;
    variant: keyof typeof pillVariants;
    large?: boolean;
    children: ReactNode;
}) {
    return (
        <a
            href={href}
            className={`pill inline-flex items-center rounded-full font-semibold ${
                large ? 'min-h-13 gap-2.5 px-6 text-base' : 'min-h-11 gap-2 px-5 text-[15px]'
            } ${pillVariants[variant]}`}
        >
            {children}
        </a>
    );
}

function Icon({
    size = 22,
    width = 1.75,
    className,
    children,
}: {
    size?: number;
    width?: number;
    className?: string;
    children: ReactNode;
}) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={width}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={className}
        >
            {children}
        </svg>
    );
}

function ArrowIcon({ size = 16, className }: { size?: number; className?: string }) {
    return (
        <Icon size={size} width={2} className={className}>
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </Icon>
    );
}

function DatabaseIcon({ layered = false }: { layered?: boolean }) {
    return (
        <Icon>
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M3 5v14a9 3 0 0 0 18 0V5" />
            {layered && <path d="M3 12a9 3 0 0 0 18 0" />}
        </Icon>
    );
}

function GaugeIcon() {
    return (
        <Icon>
            <path d="m12 14 4-4" />
            <path d="M3.34 19a10 10 0 1 1 17.32 0" />
        </Icon>
    );
}

function AnchorIcon({ size = 22 }: { size?: number }) {
    return (
        <Icon size={size}>
            <path d="M12 22V8" />
            <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
            <circle cx="12" cy="5" r="3" />
        </Icon>
    );
}

function ScanIcon() {
    return (
        <Icon>
            <path d="M3 7V5a2 2 0 0 1 2-2h2" />
            <path d="M17 3h2a2 2 0 0 1 2 2v2" />
            <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
            <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
        </Icon>
    );
}

function FlaskIcon() {
    return (
        <Icon>
            <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" />
            <path d="M8.5 2h7" />
            <path d="M7 16h10" />
        </Icon>
    );
}

function DrumIcon() {
    return (
        <Icon>
            <rect x="5" y="3" width="14" height="18" rx="2" />
            <path d="M5 9h14M5 15h14" />
            <path d="M10 3v2" />
        </Icon>
    );
}

function PackageIcon() {
    return (
        <Icon>
            <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
            <path d="M12 22V12" />
            <path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7" />
            <path d="m7.5 4.27 9 5.15" />
        </Icon>
    );
}

function TruckIcon() {
    return (
        <Icon>
            <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
            <path d="M15 18H9" />
            <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
            <circle cx="17" cy="18" r="2" />
            <circle cx="7" cy="18" r="2" />
        </Icon>
    );
}

function TestTubeIcon() {
    return (
        <Icon>
            <path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2" />
            <path d="M8.5 2h7" />
            <path d="M14.5 16h-5" />
        </Icon>
    );
}

function CarIcon() {
    return (
        <Icon size={18}>
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
            <circle cx="7" cy="17" r="2" />
            <path d="M9 17h6" />
            <circle cx="17" cy="17" r="2" />
        </Icon>
    );
}

function FactoryIcon() {
    return (
        <Icon size={18}>
            <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
            <path d="M17 18h1M12 18h1M7 18h1" />
        </Icon>
    );
}

function WrenchIcon() {
    return (
        <Icon size={18}>
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </Icon>
    );
}

function MailIcon() {
    return (
        <Icon size={16} width={2}>
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </Icon>
    );
}

function PhoneIcon() {
    return (
        <Icon size={16} width={2}>
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </Icon>
    );
}
