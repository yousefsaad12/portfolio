import { BookOpen, Linkedin, Twitter, Github, FileText } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  name: string;
  href: string;
  external: boolean;
  icon: LucideIcon;
}

export const cvUrl =
  "https://drive.google.com/file/d/1d7CBqHn9ZJDEHgdEPe6f44U9pWMBtVyN/view?usp=drive_link";

export const navItems: NavItem[] = [
  {
    name: "Blog",
    href: "https://medium.com/@yousefsaadmohamed1",
    external: true,
    icon: BookOpen,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/yousefsaad1/",
    external: true,
    icon: Linkedin,
  },

  {
    name: "X",
    href: "https://x.com/Youseffsaadx",
    external: true,
    icon: Twitter,
  },
  {
    name: "GitHub",
    href: "https://github.com/yousefsaad12",
    external: true,
    icon: Github,
  },
  {
    name: "CV",
    href: cvUrl,
    external: true,
    icon: FileText,
  },
];
