import { useState } from "react";
import { X } from "lucide-react";

const POLICY_CONTENT = {
  "Security Policy":
    "Richenia Tech enforces rigorous cryptographic protocols to safeguard infrastructure data. All network sessions are strictly verified via stateful JSON Web Tokens (JWT) alongside server-side mutation protection utilizing atomic database idempotency validation blocks to mitigate structural vulnerabilities, race conditions, and injection surface vectors.",
  "Terms of Service":
    "By accessing the Richenia Tech IT Helpdesk management platform, authorized internal personnel and registered clients agree to utilize computational ticketing workflows strictly for internal organizational troubleshooting. System access logs, resource allocations, and operational metadata are monitored natively to maintain operational integrity.",
  "Privacy Documentation":
    "Platform telemetry data, user profile structures, and reported ticket body contexts are retained securely within encrypted database partitions solely to facilitate organizational enterprise support. No technical metadata, personally identifiable keys, or resolution logs are shared with external third-party syndicates.",
};

const PolicyModal = ({ title, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/70 backdrop-blur-sm px-4">
    <div className="w-full max-w-md rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl">
      <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
        <p className="text-sm font-semibold text-zinc-900 dark:text-white tracking-tight">
          {title}
        </p>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-200"
        >
          <X className="h-4 w-4" strokeWidth={2.2} />
        </button>
      </div>
      <div className="px-6 py-5">
        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
          {POLICY_CONTENT[title]}
        </p>
      </div>
      <div className="flex justify-end px-6 py-4 border-t border-zinc-200 dark:border-zinc-800">
        <button
          onClick={onClose}
          className="rounded-lg bg-zinc-900 dark:bg-white px-4 py-2 text-sm font-semibold text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all duration-200"
        >
          Close
        </button>
      </div>
    </div>
  </div>
);

const Footer = () => {
  const [activePolicy, setActivePolicy] = useState(null);

  const links = ["Security Policy", "Terms of Service", "Privacy Documentation"];

  return (
    <footer className="bg-zinc-50 dark:bg-zinc-950 py-4 px-8 text-xs text-zinc-400 dark:text-zinc-600 flex flex-col sm:flex-row gap-2 justify-between items-center border-t border-zinc-200 dark:border-zinc-800">
      <span>© 2026 Richenia Tech. All rights reserved.</span>

      <span className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        {links.map((link, i) => (
          <span key={link} className="flex items-center gap-2">
            {i > 0 && <span className="text-zinc-300 dark:text-zinc-700">|</span>}
            <button
              onClick={() => setActivePolicy(link)}
              className="hover:text-zinc-900 dark:hover:text-white underline-offset-2 hover:underline transition-colors duration-200"
            >
              {link}
            </button>
          </span>
        ))}
      </span>

      {activePolicy && (
        <PolicyModal title={activePolicy} onClose={() => setActivePolicy(null)} />
      )}
    </footer>
  );
};

export default Footer;