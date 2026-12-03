import { type ChangeEvent, type ReactNode, useEffect, useState } from 'react';

import type { Field, FieldSet } from './modules';

type Values = Partial<Record<Field, string | null>>;

/** The image, title, content and URL inputs a module uses, named to match the Rust form structs. */
export default function ContentFields({
    fields,
    values,
    errors,
    requireTitle = false,
}: {
    fields: FieldSet;
    values: Values;
    errors: Record<string, string | undefined>;
    requireTitle?: boolean;
}) {
    return (
        <div className="flex flex-col gap-6">
            {fields.image && (
                <ImageField
                    label={fields.image.label}
                    hint={fields.image.hint}
                    current={values.image ?? null}
                    error={errors.image}
                />
            )}
            {fields.title && (
                <TextField
                    name="title"
                    label={fields.title.label}
                    hint={fields.title.hint}
                    defaultValue={values.title}
                    error={errors.title}
                    required={requireTitle}
                />
            )}
            {fields.content && (
                <TextField
                    name="content"
                    label={fields.content.label}
                    hint={fields.content.hint}
                    defaultValue={values.content}
                    error={errors.content}
                    multiline
                />
            )}
            {fields.url && (
                <TextField
                    name="url"
                    label={fields.url.label}
                    hint={fields.url.hint}
                    defaultValue={values.url}
                    error={errors.url}
                    placeholder="https://"
                />
            )}
        </div>
    );
}

export function TextField({
    name,
    label,
    hint,
    defaultValue,
    error,
    multiline = false,
    required = false,
    type = 'text',
    placeholder,
}: {
    name: string;
    label: string;
    hint?: string;
    defaultValue?: string | number | null;
    error?: string;
    multiline?: boolean;
    required?: boolean;
    type?: string;
    placeholder?: string;
}) {
    const id = `field-${name}`;
    const input = `w-full rounded-xl border bg-white px-4 text-[15px] text-navy outline-none transition-colors placeholder:text-[#A3AAB6] focus:border-blue focus:ring-3 focus:ring-blue/15 ${
        error ? 'border-[#D93B3B]' : 'border-line'
    }`;

    return (
        <FieldShell id={id} label={label} hint={hint} error={error} required={required}>
            {multiline ? (
                <textarea
                    id={id}
                    name={name}
                    rows={3}
                    defaultValue={defaultValue ?? ''}
                    aria-invalid={!!error}
                    className={`${input} resize-y py-3 leading-normal`}
                />
            ) : (
                <input
                    id={id}
                    name={name}
                    type={type}
                    defaultValue={defaultValue ?? ''}
                    required={required}
                    placeholder={placeholder}
                    aria-invalid={!!error}
                    className={`${input} min-h-12`}
                />
            )}
        </FieldShell>
    );
}

function ImageField({
    label,
    hint,
    current,
    error,
}: {
    label: string;
    hint?: string;
    current: string | null;
    error?: string;
}) {
    const [preview, setPreview] = useState<string | null>(null);
    const [remove, setRemove] = useState(false);

    useEffect(() => () => void (preview && URL.revokeObjectURL(preview)), [preview]);

    const pick = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        setPreview(file ? URL.createObjectURL(file) : null);
        if (file) setRemove(false);
    };

    const shown = preview ?? (remove ? null : current);

    return (
        <FieldShell id="field-image" label={label} hint={hint} error={error}>
            <div className="flex flex-wrap items-center gap-4">
                <div className="flex aspect-[4/3] w-40 flex-none items-center justify-center overflow-hidden rounded-xl border border-line bg-[repeating-conic-gradient(#F0F2F5_0_25%,#fff_0_50%)] bg-[length:16px_16px]">
                    {shown ? (
                        <img src={shown} alt="" className="block size-full object-contain" />
                    ) : (
                        <span className="text-[13px] text-slate">No image</span>
                    )}
                </div>
                <div className="flex flex-col items-start gap-2.5">
                    <label className="inline-flex min-h-10 cursor-pointer items-center rounded-full bg-navy px-4 text-sm font-semibold text-white hover:bg-blue">
                        {current || preview ? 'Replace image' : 'Upload image'}
                        <input
                            id="field-image"
                            type="file"
                            name="image"
                            accept="image/png,image/jpeg,image/webp,image/gif"
                            onChange={pick}
                            className="sr-only"
                        />
                    </label>
                    {current && !preview && (
                        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate">
                            <input
                                type="checkbox"
                                name="remove_image"
                                value="1"
                                checked={remove}
                                onChange={(event) => setRemove(event.target.checked)}
                                className="size-4 accent-orange"
                            />
                            Remove image
                        </label>
                    )}
                    <span className="text-[13px] text-slate">JPG, PNG, WebP or GIF, up to 5 MB.</span>
                </div>
            </div>
        </FieldShell>
    );
}

function FieldShell({
    id,
    label,
    hint,
    error,
    required = false,
    children,
}: {
    id: string;
    label: string;
    hint?: string;
    error?: string;
    required?: boolean;
    children: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-2">
            <label htmlFor={id} className="text-sm font-semibold">
                {label}
                {required && <span className="text-orange"> *</span>}
            </label>
            {children}
            {error ? (
                <p className="m-0 text-[13px] text-[#D93B3B]">{error}</p>
            ) : (
                hint && <p className="m-0 text-[13px] text-slate">{hint}</p>
            )}
        </div>
    );
}

export function SubmitButton({ processing, children }: { processing: boolean; children: ReactNode }) {
    return (
        <button
            type="submit"
            disabled={processing}
            className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-orange px-6 text-[15px] font-semibold text-navy transition-colors hover:bg-[#FF6F3E] disabled:cursor-wait disabled:opacity-60"
        >
            {processing ? 'Saving…' : children}
        </button>
    );
}
