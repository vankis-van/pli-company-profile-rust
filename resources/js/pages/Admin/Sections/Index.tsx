import { Link } from '@inertiajs/react';

import { modules } from '../../../components/admin/modules';
import AdminLayout from '../../../layouts/AdminLayout';
import type { Section } from '../../../types/content';

export default function Index({ sections }: { sections: Section[] }) {
    return (
        <AdminLayout title="Home page" menu={sections}>
            <p className="-mt-4 mb-0 max-w-[620px] text-[17px] leading-normal text-slate">
                Each module is one part of the home page, in the order visitors see it. Pick one to edit its text,
                images and links.
            </p>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3">
                {sections.map((section) => {
                    const blocks = section.blocks ?? [];
                    const cover = section.image ?? blocks.find((block) => block.image)?.image;
                    const items = modules[section.key].items;

                    return (
                        <Link
                            key={section.key}
                            href={`/admin/sections/${section.key}`}
                            className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:text-navy hover:shadow-[0_12px_32px_rgba(7,31,64,.1)]"
                        >
                            <div className="flex aspect-[16/7] items-center justify-center overflow-hidden bg-[#EEF1F5]">
                                {cover ? (
                                    <img
                                        src={cover}
                                        alt=""
                                        className={`block size-full transition-transform duration-500 group-hover:scale-105 ${
                                            section.key === 'brands' ? 'object-contain p-8' : 'object-cover'
                                        }`}
                                    />
                                ) : (
                                    <span className="px-6 text-center text-lg font-semibold text-[#9AA3B1]">
                                        {section.title?.replace(/[()]/g, '') ?? section.name}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col gap-1 p-5">
                                <div className="flex items-baseline justify-between gap-3">
                                    <span className="text-lg font-semibold">
                                        <span className="mr-2 text-sm text-slate">
                                            {String(section.position + 1).padStart(2, '0')}
                                        </span>
                                        {section.name}
                                    </span>
                                    {items && (
                                        <span className="text-[13px] whitespace-nowrap text-slate">
                                            {blocks.length}{' '}
                                            {blocks.length === 1 ? items.singular : items.label.toLowerCase()}
                                        </span>
                                    )}
                                </div>
                                <p className="m-0 text-sm leading-normal text-slate">
                                    {modules[section.key].description}
                                </p>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </AdminLayout>
    );
}
