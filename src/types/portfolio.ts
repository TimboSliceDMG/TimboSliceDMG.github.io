export type FilterCategory = 'all' | 'webapp' | '3dgame' | 'tools';

export type ProjectCategory = Exclude<FilterCategory, 'all'>;

export interface PillarItem {
  label: string;
  className: string;
}

export interface ProjectBadge {
  label: string;
  className: string;
}

export interface ProjectTag {
  label: string;
  className: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectItem {
  id: string;
  monogram: string;
  monogramClassName: string;
  title: string;
  description: string;
  categories: ProjectCategory[];
  badges: ProjectBadge[];
  imageSrc: string;
  imageAlt: string;
  imageClassName?: string;
  imageBadge: string;
  imageBadgeClassName: string;
  tags?: ProjectTag[];
  primaryLink: ProjectLink;
  secondaryLink?: ProjectLink;
}

export interface ArchiveLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface ArchiveItem {
  id: string;
  title: string;
  description: string;
  links: ArchiveLink[];
}

export interface MediaKitItem {
  title: string;
  meta: string;
  src: string;
}
