import type { SectionKey } from '../../types/content';

export type Field = 'image' | 'title' | 'content' | 'url';

export type FieldSet = Partial<Record<Field, { label: string; hint?: string }>>;

type Module = {
    description: string;
    header: FieldSet;
    items?: { label: string; singular: string; fields: FieldSet };
};

const heading = {
    label: 'Heading',
    hint: 'Wrap a word in (brackets) to colour it orange.',
};

const link = (label: string) => ({
    label,
    hint: 'A full address (https://…), a page path (/…), a section (#services), mailto: or tel:.',
});

/** Which fields each part of the home page uses, and what to call them. */
export const modules: Record<SectionKey, Module> = {
    hero: {
        description: 'Full-screen photo, badge, tagline and the scrolling words under it.',
        header: {
            image: { label: 'Background photo', hint: 'Landscape, at least 1920 px wide.' },
            title: { label: 'Badge text' },
            content: { label: 'Tagline' },
            url: link('“Explore services” button link'),
        },
        items: { label: 'Scrolling words', singular: 'word', fields: { title: { label: 'Word' } } },
    },
    numbers: {
        description: 'The four key figures under the hero.',
        header: {},
        items: {
            label: 'Figures',
            singular: 'figure',
            fields: {
                title: { label: 'Figure', hint: 'A unit after a space is shown smaller, as in “17,000 t”.' },
                content: { label: 'Label' },
            },
        },
    },
    services: {
        description: 'Service cards with a heading and call to action.',
        header: { title: heading, content: { label: 'Intro' }, url: link('Button link') },
        items: {
            label: 'Services',
            singular: 'service',
            fields: {
                image: { label: 'Icon', hint: 'Optional. Square PNG; replaces the built-in icon.' },
                title: { label: 'Title' },
                content: { label: 'Description' },
                url: link('Card link (optional)'),
            },
        },
    },
    process: {
        description: 'The three animated terminal steps.',
        header: { title: heading },
        items: {
            label: 'Steps',
            singular: 'step',
            fields: { title: { label: 'Step' }, content: { label: 'Description' } },
        },
    },
    markets: {
        description: 'Market tabs, each with a photo and description.',
        header: { title: heading },
        items: {
            label: 'Markets',
            singular: 'market',
            fields: {
                image: { label: 'Photo', hint: 'Wide landscape photo.' },
                title: { label: 'Market' },
                content: { label: 'Description' },
                url: link('Photo link (optional)'),
            },
        },
    },
    facilities: {
        description: 'Photo cards for each facility on site.',
        header: { title: { ...heading, hint: `${heading.hint} Type → for the orange arrow.` } },
        items: {
            label: 'Facilities',
            singular: 'facility',
            fields: {
                image: { label: 'Photo', hint: '4:3 photo.' },
                title: { label: 'Facility' },
                content: { label: 'Caption' },
                url: link('Card link (optional)'),
            },
        },
    },
    brands: {
        description: 'Logos of brands blended at PLI.',
        header: { title: { label: 'Caption' } },
        items: {
            label: 'Logos',
            singular: 'logo',
            fields: {
                image: { label: 'Logo', hint: 'PNG with a transparent background.' },
                title: { label: 'Brand name' },
                url: link('Brand website (optional)'),
            },
        },
    },
    location: {
        description: 'Map heading and the two pinned sites.',
        header: { title: heading },
        items: {
            label: 'Map pins',
            singular: 'pin',
            fields: { title: { label: 'Name' }, content: { label: 'Area' } },
        },
    },
    contact: {
        description: 'Closing call to action.',
        header: { title: heading, content: { label: 'Text' }, url: link('“Send an enquiry” button link') },
    },
};
