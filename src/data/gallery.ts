const modules = import.meta.glob("../assets/gallery/*/*.{webp,jpg,jpeg,png,svg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

/** 640px WebP twins of every gallery image (see the `?thumb` directive in vite.config.ts), keyed like `modules`. */
const thumbModules = import.meta.glob("../assets/gallery/*/*.{webp,jpg,jpeg,png}", {
  eager: true,
  import: "default",
  query: "?thumb",
}) as Record<string, string>;

/** Intrinsic size of every raster image (vite-imagetools metadata, no extra files emitted). */
const metaModules = import.meta.glob("../assets/gallery/*/*.{webp,jpg,jpeg,png}", {
  eager: true,
  import: "default",
  query: "?inline&as=meta:width;height",
}) as Record<string, {width: number; height: number}>;

const LOGO_SUFFIX = "-logo.";

const galleryImages: Record<string, string[]> = {};
const galleryLogos: Record<string, string> = {};
const galleryThumbs: Record<string, string[]> = {};

const sizes = new Map<string, {width: number; height: number}>();

Object.keys(modules)
  .sort()
  .forEach((path) => {
    const segments = path.split("/");
    const id = segments[segments.length - 2];
    const filename = segments[segments.length - 1];
    const size = metaModules[path];
    if (size) {
      sizes.set(modules[path], size);
      if (thumbModules[path]) sizes.set(thumbModules[path], size);
    }

    if (filename.includes(LOGO_SUFFIX)) {
      galleryLogos[id] = modules[path];
      return;
    }

    if (!galleryImages[id]) galleryImages[id] = [];
    galleryImages[id].push(modules[path]);
    (galleryThumbs[id] ??= []).push(thumbModules[path] ?? modules[path]);
  });

export { galleryImages };

/** Real photos only, excludes the entry's logo (see getLogoImage). */
export function getGalleryImages(id: string): string[] {
  return galleryImages[id] ?? [];
}

export function getHeroImage(id: string): string | undefined {
  return galleryImages[id]?.[0];
}

/** The small brand mark for an entry, named `<id>-logo.<ext>` in its gallery folder. Not a photo. */
export function getLogoImage(id: string): string | undefined {
  return galleryLogos[id];
}

/** Small (640px) version of an entry's nth photo, for list rows and thumbnail strips. */
export function getThumbImage(id: string, index = 0): string | undefined {
  return galleryThumbs[id]?.[index];
}

/** Small versions of every photo, same order as getGalleryImages. */
export function getThumbImages(id: string): string[] {
  return galleryThumbs[id] ?? [];
}

/** Real pixel size of a gallery image (full or thumb src). Undefined for svg or unknown srcs. */
export function getImageSize(src?: string): {width: number; height: number} | undefined {
  return src ? sizes.get(src) : undefined;
}

/** CSS aspect-ratio value ("w / h") for a gallery image. */
export function getImageRatio(src?: string): string | undefined {
  const size = getImageSize(src);
  return size ? `${size.width} / ${size.height}` : undefined;
}
