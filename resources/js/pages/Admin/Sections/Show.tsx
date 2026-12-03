import { Form, Link, router } from '@inertiajs/react';

import ContentFields, { SubmitButton } from '../../../components/admin/ContentFields';
import { modules } from '../../../components/admin/modules';
import AdminLayout from '../../../layouts/AdminLayout';
import type { Block, Section } from '../../../types/content';

export default function Show({
    section,
    blocks,
    fixed,
    menu,
}: {
    section: Section;
    blocks: Block[];
    fixed: boolean;
    menu: Section[];
}) {
    const module = modules[section.key];
    const items = module.items;
    const hasHeader = Object.keys(module.header).length > 0;

    const destroy = (block: Block) => {
        if (!confirm(`Delete “${block.title}”? This can't be undone.`)) return;
        router.delete(`/admin/blocks/${block.id}`, { preserveScroll: true });
    };

    return (
        <AdminLayout
            title={section.name}
            menu={menu}
            active={section.key}
            actions={
                <a
                    href={`/#${anchors[section.key]}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[15px] font-medium text-blue"
                >
                    View on site ↗
                </a>
            }
        >
            <p className="-mt-4 mb-0 text-[17px] text-slate">{module.description}</p>

            {hasHeader && (
                <Card title="Section">
                    <Form
                        action={`/admin/sections/${section.key}?_method=put`}
                        method="post"
                        options={{ preserveScroll: true }}
                        className="flex flex-col gap-6"
                    >
                        {({ errors, processing }) => (
                            <>
                                <ContentFields
                                    key={`${section.image}`}
                                    fields={module.header}
                                    values={section}
                                    errors={errors}
                                />
                                <div>
                                    <SubmitButton processing={processing}>Save section</SubmitButton>
                                </div>
                            </>
                        )}
                    </Form>
                </Card>
            )}

            {items && (
                <Card
                    title={items.label}
                    action={
                        !fixed && (
                            <Link
                                href={`/admin/sections/${section.key}/blocks/create`}
                                className="inline-flex min-h-10 items-center rounded-full bg-navy px-4 text-sm font-semibold text-white hover:bg-blue hover:text-white"
                            >
                                + Add {items.singular}
                            </Link>
                        )
                    }
                >
                    {blocks.length === 0 ? (
                        <p className="m-0 text-[15px] text-slate">No {items.label.toLowerCase()} yet.</p>
                    ) : (
                        <ul className="m-0 flex list-none flex-col divide-y divide-line p-0">
                            {blocks.map((block) => (
                                <li
                                    key={block.id}
                                    className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3.5 first:pt-0 last:pb-0"
                                >
                                    <span className="w-6 flex-none text-right text-[13px] font-medium text-slate">
                                        {block.position + 1}
                                    </span>
                                    {items.fields.image && (
                                        <span className="flex h-12 w-16 flex-none items-center justify-center overflow-hidden rounded-lg bg-[#EEF1F5] max-sm:hidden">
                                            {block.image && (
                                                <img
                                                    src={block.image}
                                                    alt=""
                                                    className="block size-full object-contain"
                                                />
                                            )}
                                        </span>
                                    )}
                                    <div className="flex min-w-0 flex-1 flex-col">
                                        <span className="truncate text-[15px] font-semibold">{block.title}</span>
                                        {(block.content || block.url) && (
                                            <span className="truncate text-[13px] text-slate">
                                                {[block.content, block.url].filter(Boolean).join(' · ')}
                                            </span>
                                        )}
                                    </div>
                                    <div className="ml-auto flex flex-none items-center gap-1 max-sm:w-full max-sm:justify-end">
                                        <Link
                                            href={`/admin/blocks/${block.id}/edit`}
                                            className="inline-flex min-h-9 items-center rounded-full px-3.5 text-sm font-semibold hover:bg-mist"
                                        >
                                            Edit
                                        </Link>
                                        {!fixed && (
                                            <button
                                                type="button"
                                                onClick={() => destroy(block)}
                                                className="inline-flex min-h-9 cursor-pointer items-center rounded-full px-3.5 text-sm font-semibold text-[#D93B3B] hover:bg-[#FDECEC]"
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                    {fixed && (
                        <p className="mt-4 mb-0 text-[13px] text-slate">
                            These {items.label.toLowerCase()} are tied to the page's animation and map, so they can be
                            edited but not added or removed.
                        </p>
                    )}
                </Card>
            )}
        </AdminLayout>
    );
}

const anchors: Record<Section['key'], string> = {
    hero: 'top',
    numbers: 'top',
    services: 'services',
    process: 'journey',
    markets: 'profile',
    facilities: 'facilities',
    brands: 'facilities',
    location: 'location',
    contact: 'contact',
};

export function Card({
    title,
    action,
    children,
}: {
    title: string;
    action?: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <section className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="m-0 text-xl font-semibold tracking-[-0.01em]">{title}</h2>
                {action}
            </div>
            {children}
        </section>
    );
}
