export const CATEGORIES = ['React', 'javascript ', 'Pyton', 'SCSS', 'AI']
export const REMOTE_CATEGORIES = 'Community'
export const All_CATEGORIES = 'All'
export const Page_SIZE = 6
export const EMPTY_POST = [
    "title",
    "excerpt",
    "content",
    "category",
    "image",
    "author"
];
export const FIELD_ORDER = {
    title: '',
    excerpt: '',
    content: '',
    category: '',
    image: '',
    author: '',
};
export const LIMITES = {
    title: { min: 3, max: 120 },
    excerpt: { min: 20, max: 200 },
    content: { min: 100, },
    author: { min: 2, max: 60 },
}