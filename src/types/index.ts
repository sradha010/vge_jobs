export interface NavItem {
  label: string;
  href: string;
}

export interface PageMeta {
  title: string;
  description?: string;
}

export interface Job {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: "full-time" | "part-time" | "contract" | "internship";
  description: string;
  postedAt: string;
}