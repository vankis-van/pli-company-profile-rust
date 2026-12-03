import { Form as InertiaForm, Link } from '@inertiajs/react';

import ContentFields, { SubmitButton, TextField } from '../../../components/admin/ContentFields';
import { modules } from '../../../components/admin/modules';
import AdminLayout from '../../../layouts/AdminLayout';
import type { Block, Section } from '../../../types/content';
import { Card } from '../Sections/Show';

export default function Form({
    section,
    block,
    position,
    menu,
}: {
    section: Section;
    block: Block | null;
    position: number;
    menu: Section[];
}) {
    const items = modules[section.key].items;
    const singular = items?.singular ?? 'item';
    const back = `/admin/sections/${section.key}`;

    return (
        <AdminLayout
            title={block ? `Edit ${singular}` : `Add ${singular}`}
            menu={menu}
            active={section.key}
            actions={
                <Link href={back} className="text-[15px] font-medium text-blue">
                    ← Back to {section.name}
                </Link>
            }
        >
            <Card title={block?.title ?? `New ${singular}`}>
                <InertiaForm
                    action={block ? `/admin/blocks/${block.id}?_method=put` : `/admin/sections/${section.key}/blocks`}
                    method="post"
                    className="flex flex-col gap-6"
                >
                    {({ errors, processing }) => (
                        <>
                            <ContentFields
                                fields={items?.fields ?? { title: { label: 'Title' } }}
                                values={block ?? {}}
                                errors={errors}
                                requireTitle
                            />
                            <div className="max-w-40">
                                <TextField
                                    name="order"
                                    label="Order"
                                    type="number"
                                    hint="Lower numbers show first."
                                    defaultValue={position + 1}
                                    error={errors.order}
                                />
                            </div>
                            <div className="flex flex-wrap items-center gap-4">
                                <SubmitButton processing={processing}>
                                    {block ? 'Save changes' : `Add ${singular}`}
                                </SubmitButton>
                                <Link href={back} className="text-[15px] font-medium text-slate">
                                    Cancel
                                </Link>
                            </div>
                        </>
                    )}
                </InertiaForm>
            </Card>
        </AdminLayout>
    );
}
