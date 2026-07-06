import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import { STATUS_OPTIONS } from "../utils/meta";

const StatusUpdateMenu = ({ currentStatus, onUpdate, updating }) => {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  const positionMenu = () => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    setCoords({ top: rect.bottom + 6, left: rect.right - 160 });
  };

  useLayoutEffect(() => {
    if (open) positionMenu();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    const handleScroll = () => positionMenu();
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleScroll);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleScroll);
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        onClick={() => setOpen((v) => !v)}
        disabled={updating}
        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-500 hover:shadow-sm transition-all duration-200 disabled:opacity-50"
      >
        {updating ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin no-theme-transition" />
        ) : (
          <>
            Update
            <ChevronDown
              className={`h-3.5 w-3.5 no-theme-transition transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
          </>
        )}
      </button>

      {open && (
        <div
          ref={menuRef}
          style={{ position: "fixed", top: coords.top, left: coords.left }}
          className="z-50 w-40 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-xl shadow-black/10 dark:shadow-black/40 overflow-hidden no-theme-transition"
        >
          {STATUS_OPTIONS.map((s) => (
            <button
              key={s}
              onClick={() => {
                setOpen(false);
                if (s !== currentStatus) onUpdate(s);
              }}
              className={`w-full text-left px-4 py-2.5 text-xs transition-colors duration-150 hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                s === currentStatus
                  ? "text-zinc-900 dark:text-white font-semibold bg-zinc-50 dark:bg-zinc-800"
                  : "text-zinc-600 dark:text-zinc-300"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </>
  );
};

export default StatusUpdateMenu;