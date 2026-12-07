import { useToastStore } from "../../store/uiStore";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { cx } from "../../utils/helpers";

const ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
} as const;

const COLORS = {
  success: "border-emerald-500/40 text-emerald-600 dark:text-emerald-400",
  error: "border-red-500/40 text-red-600 dark:text-red-400",
  info: "border-blue-500/40 text-blue-600 dark:text-blue-400",
} as const;

export function Toaster() {
  const { toasts, dismiss } = useToastStore();
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-80 flex-col gap-2">
      {toasts.map((t) => {
        const Icon = ICONS[t.type];
        return (
          <div
            key={t.id}
            className={cx(
              "pointer-events-auto flex items-start gap-2 rounded-xl border bg-white/95 px-3 py-2.5 text-sm shadow-lg backdrop-blur dark:bg-zinc-900/95",
              COLORS[t.type],
              "animate-slide-up"
            )}
            role="status"
          >
            <Icon className="mt-0.5 h-4 w-4 shrink-0" />
            <span className="flex-1 text-zinc-800 dark:text-zinc-200">{t.message}</span>
            <button
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss notification"
              className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
