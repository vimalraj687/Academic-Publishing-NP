import { Phone, Mail } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-orange-500 text-white text-sm py-2.5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-1">
        <a
          href="tel:+919696263646"
          className="flex items-center gap-2 hover:text-orange-100 transition-colors font-medium"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          +91 9696 263646
        </a>
        <a
          href="mailto:info@mripub.com"
          className="flex items-center gap-2 hover:text-orange-100 transition-colors font-medium"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          info@mripub.com
        </a>
      </div>
    </div>
  );
}
