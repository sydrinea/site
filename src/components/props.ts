import type { Heading } from "../lib/toc.ts";

/** A bordered, rounded link whose outline draws clockwise on hover and focus. */
export interface ButtonProps {
  href: string;
  /** Opens in a new tab and shows the external-link arrow. */
  external?: boolean;
  /** Marks the page the link points at. */
  current?: boolean;
  /** Fills the width of its container and left-aligns its content. */
  block?: boolean;
}

/** One link in the navigation bar. */
export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

/** The sticky top bar: the wordmark and one `Button` per item. */
export interface NavBarProps {
  items: NavItem[];
  /** The path of the page being shown, used to mark the current item. */
  path: string;
}

/** The page footer: copyright line and webring link. */
export interface FooterProps {
  name: string;
  webring: { root: string; slug: string };
}

/** The post fields a list row shows. */
export interface PostSummary {
  slug: string;
  title: string;
  pubDate: string;
  featured?: boolean;
}

/** One post as a bordered row: date, title and the featured mark. */
export interface PostRowProps {
  post: PostSummary;
}

/** Posts as a column of `PostRow`s, in the order given. */
export interface PostListProps {
  posts: PostSummary[];
}

/** The table of contents: a sticky side column, or a bottom sheet on narrow screens. */
export interface TocProps {
  headings: Heading[];
  variant: "floating" | "sheet";
}

/** The topographic contour graphic, drawn as inline SVG. */
export interface ContoursProps {
  seed: string;
  levels: number;
  width: number;
  height: number;
}

/** A labelled link to an outside profile. */
export interface SocialLink {
  label: string;
  href: string;
}

/** One `Button` per social link. */
export interface SocialLinksProps {
  links: SocialLink[];
}

/** The post a previous or next button points at. */
export interface PostRef {
  slug: string;
  title: string;
}

/** The previous and next buttons at the end of a post; a missing side renders nothing. */
export interface PostNavProps {
  previous?: PostRef;
  next?: PostRef;
}

/** The page shell: head metadata, navigation, content slot and footer. */
export interface BaseProps {
  title: string;
  description: string;
  /** The Open Graph type; defaults to `website`. */
  type?: "website" | "article";
}
