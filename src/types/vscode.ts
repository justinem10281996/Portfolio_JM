export interface PFile {
  id: string;
  n: string;
  d: string;
  l: string;
  a: string;
  i: string;
  c: string;
}

export interface ProjectView {
  name: string;
  subtitle: string;
  cover: string;
  gallery: string[];
  tags: string[];
  desc: string;
  link: string;
  github: string;
  tiktok: string;
  live: boolean;
}

export interface LbState {
  gallery: string[];
  index: number;
  title: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}
