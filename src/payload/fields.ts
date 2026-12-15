import type { Field, GlobalConfig, TextField, TextareaField, UploadField } from "payload";
import { drafts, previewUrl } from "./drafts";
import { revalidateSite } from "./revalidate";

export const text = (name: string, label?: string, extra: Partial<TextField> = {}) =>
  ({ name, type: "text", required: true, ...(label && { label }), ...extra }) as TextField;

export const area = (name: string, label?: string, description?: string, extra: Partial<TextareaField> = {}) =>
  ({ name, type: "textarea", required: true, ...(label && { label }), ...(description && { admin: { description } }), ...extra }) as TextareaField;

export const paragraphs = (name: string, label?: string) => area(name, label, "Leave a blank line between paragraphs.");
export const lines = (name: string, label?: string) => area(name, label, "One item per line.");

export const image = (name: string, label?: string, extra: Partial<UploadField> = {}) =>
  ({ name, type: "upload", relationTo: "media", required: true, ...(label && { label }), ...extra }) as UploadField;

export const group = (name: string, fields: Field[], label?: string): Field => ({ name, type: "group", fields, ...(label && { label }) });

/*
 * Settings that tune the design are hidden from the admin, so editing content cannot upset the layout.
 * Their saved values are still used by the site.
 */

/** Phone heading size: a smaller number gives bigger text. */
export const titleSize: Field = { name: "phoneTitleSize", type: "number", admin: { hidden: true } };

/** Optional phone-sized version of a photo; the main photo is used when none is chosen. */
export const mobileImage = (name = "mobileImage", label = "Image for phones (optional)"): Field =>
  image(name, label, { required: false, admin: { description: "Shown on screens narrower than 768px. If left empty, the main image is used." } });

/** Optional per-image placement in the frame. Empty uses the photo's own focal point. */
export const imagePosition = (prefix = ""): Field[] => {
  const name = (n: string) => (prefix ? prefix + n[0].toUpperCase() + n.slice(1) : n);
  const num = (n: string, label: string, description: string): Field => ({
    name: name(n), type: "number", label, min: 0, max: 100, admin: { description, step: 5 },
  });
  return [
    num("positionY", "Move image up or down (%)", "50 is centred. A lower number moves the picture down (shows more of the top of the photo); a higher number moves it up. Leave empty to use the photo's own focal point."),
    num("positionX", "Move image left or right (%)", "50 is centred. A lower number moves the picture right; a higher number moves it left. Leave empty to use the photo's own focal point."),
  ];
};

export const hero = (): Field => group("hero", [image("image"), mobileImage(), ...imagePosition(), text("title"), titleSize], "Top of page");

export const seo = (): Field =>
  group("seo", [text("title", "Page title"), area("description", "Search description")], "Search engines");

/** `path` is the page the Preview button opens. */
export const page = (slug: string, label: string, path: string, fields: Field[]): GlobalConfig => ({
  slug,
  label,
  admin: { group: "Pages", preview: () => previewUrl(path) },
  versions: { ...drafts, max: 10 },
  hooks: { afterChange: [({ context }) => revalidateSite({ context })] },
  fields,
});
