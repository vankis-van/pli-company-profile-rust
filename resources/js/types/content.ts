export type SectionKey =
    | 'hero'
    | 'numbers'
    | 'services'
    | 'process'
    | 'markets'
    | 'facilities'
    | 'brands'
    | 'location'
    | 'contact';

export type Block = {
    id: number;
    section_id: number;
    position: number;
    title: string;
    content: string | null;
    image: string | null;
    url: string | null;
};

export type Section = {
    id: number;
    key: SectionKey;
    position: number;
    name: string;
    title: string | null;
    content: string | null;
    image: string | null;
    url: string | null;
    blocks?: Block[];
};
