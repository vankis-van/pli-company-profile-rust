import { Form, Head, Link, usePage } from '@inertiajs/react';
import { type ReactNode, useEffect, useState } from 'react';

import logo from '../../images/pli/logo.png';
import type { Section } from '../types/content';

export default function AdminLayout({
    title,
    menu,
    active,
    actions,
    children,
}: {
    title: string;
    menu: Section[];
    active?: string;
    actions?: ReactNode;
    children: ReactNode;
}) {
    return (
        <div className="min-h-svh bg-mist text-navy">
            <Head title={`${title} · Admin`} />
            <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-line bg-white lg:flex">
                <Sidebar menu={menu} active={active} />
            </aside>
            <MobileBar menu={menu} active={active} />
            <main className="lg:pl-64">
                <div className="mx-auto flex max-w-5xl flex-col gap-8 px-5 py-8 sm:px-8 sm:py-10">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <h1 className="m-0 text-[32px] leading-tight font-semibold tracking-[-0.03em]">{title}</h1>
                        {actions}
                    </div>
                    {children}
                </div>
            </main>
            <Toast />
        </div>
    );
}

function Sidebar({ menu, active }: { menu: Section[]; active?: string }) {
    return (
        <>
            <div className="flex items-center gap-3 px-6 py-6">
                <img src={logo} alt="PLI" className="h-8 w-auto" />
                <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-semibold text-slate">Admin</span>
            </div>
            <nav aria-label="Page modules" className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3">
                <SideLink href="/admin" current={active === undefined}>
                    Overview
                </SideLink>
                <p className="mt-5 mb-1.5 px-3 text-xs font-semibold tracking-wide text-slate uppercase">Home page</p>
                {menu.map((section) => (
                    <SideLink
                        key={section.key}
                        href={`/admin/sections/${section.key}`}
                        current={active === section.key}
                    >
                        {section.name}
                    </SideLink>
                ))}
            </nav>
            <div className="flex flex-col gap-1 border-t border-line p-3">
                <a
                    href="/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-10 items-center rounded-lg px-3 text-[15px] font-medium hover:bg-mist"
                >
                    View site ↗
                </a>
                <Form action="/admin/logout" method="post">
                    <button
                        type="submit"
                        className="flex min-h-10 w-full cursor-pointer items-center rounded-lg px-3 text-left text-[15px] font-medium text-slate hover:bg-mist hover:text-navy"
                    >
                        Sign out
                    </button>
                </Form>
            </div>
        </>
    );
}

function SideLink({ href, current, children }: { href: string; current: boolean; children: ReactNode }) {
    return (
        <Link
            href={href}
            aria-current={current ? 'page' : undefined}
            className={`flex min-h-10 items-center rounded-lg px-3 text-[15px] font-medium transition-colors ${
                current ? 'bg-navy text-white hover:text-white' : 'hover:bg-mist'
            }`}
        >
            {children}
        </Link>
    );
}

function MobileBar({ menu, active }: { menu: Section[]; active?: string }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="sticky top-0 z-20 border-b border-line bg-white lg:hidden">
            <div className="flex items-center justify-between px-5 py-3">
                <img src={logo} alt="PLI" className="h-8 w-auto" />
                <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpen((value) => !value)}
                    className="min-h-10 cursor-pointer rounded-full bg-mist px-4 text-sm font-semibold"
                >
                    {open ? 'Close' : 'Menu'}
                </button>
            </div>
            {open && (
                <div className="flex flex-col border-t border-line pb-3">
                    <Sidebar menu={menu} active={active} />
                </div>
            )}
        </div>
    );
}

function Toast() {
    const { flash } = usePage();
    const message = typeof flash.toast === 'string' ? flash.toast : null;
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!message) return;
        setVisible(true);
        const timer = setTimeout(() => setVisible(false), 3000);
        return () => clearTimeout(timer);
    }, [message, flash]);

    if (!message || !visible) return null;

    return (
        <div
            role="status"
            className="fixed right-5 bottom-5 z-50 rounded-xl bg-navy px-5 py-3 text-[15px] font-medium text-white shadow-[0_12px_32px_rgba(7,31,64,.25)]"
        >
            {message}
        </div>
    );
}
