/** Draft, preview, publish. Only published content is shown to the public. */
export const drafts = { drafts: { validate: true } } as const;

/** Where the admin's Preview button goes: switches the browser to draft view, then opens the page. */
export const previewUrl = (path: string) => `/preview?path=${encodeURIComponent(path)}`;
