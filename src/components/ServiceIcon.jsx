import {
  Send,
  Library,
  BookOpen,
  Link2,
  Award,
  Search,
  Server,
  BookOpenCheck,
  Globe,
  Database,
  PenTool,
  FileCheck2,
  Hash,
  FileText,
  Code2,
  ShieldCheck,
} from "lucide-react";
const iconMap = {
  send: Send,
  library: Library,
  "book-open": BookOpen,
  "link-2": Link2,
  award: Award,
  search: Search,
  server: Server,
  "book-open-check": BookOpenCheck,
  globe: Globe,
  database: Database,
  "pen-tool": PenTool,
  "file-check-2": FileCheck2,
  hash: Hash,
  "file-text": FileText,
  "code-2": Code2,
  "shield-check": ShieldCheck,
};

export function ServiceIcon({ name, className = "w-4 h-4" }) {
  const Icon = iconMap[name];
  return <Icon className={className} aria-hidden="true" />;
}
