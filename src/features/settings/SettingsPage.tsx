import { useRef, useState } from "react";
import {
  Download,
  Upload,
  Trash2,
  Sun,
  Moon,
  Monitor,
  Check,
} from "lucide-react";
import { useDataStore } from "../../store/dataStore";
import { useToastStore } from "../../store/uiStore";
import { Modal } from "../../components/common/Modal";
import { ConfirmDialog } from "../../components/common/ConfirmDialog";
import { parseImportText, type ImportPlan, type DuplicateMode } from "../../services/importExportService";
import type { AppBackup, ThemePreference, DensityPreference } from "../../types";
import { cx } from "../../utils/helpers";

const inputCls =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";
const labelCls = "mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400";

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <h3 className="text-sm font-semibold">{title}</h3>
      {description && <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{description}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

interface PendingImport {
  backup: AppBackup;
  plan: ImportPlan;
  mode: DuplicateMode;
}

export function SettingsPage() {
  const settings = useDataStore((s) => s.settings);
  const updateSettings = useDataStore((s) => s.updateSettings);
  const exportBackup = useDataStore((s) => s.exportBackup);
  const previewImport = useDataStore((s) => s.previewImport);
  const confirmImport = useDataStore((s) => s.confirmImport);
  const clearAllData = useDataStore((s) => s.clearAllData);
  const pushToast = useToastStore((s) => s.push);

  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<PendingImport | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const handleFile = async (file: File) => {
    const text = await file.text();
    const parsed = parseImportText(text);
    if (!parsed.ok) {
      pushToast(parsed.error, "error");
      return;
    }
    const plan = previewImport(parsed.backup, "skip");
    setPending({ backup: parsed.backup, plan, mode: "skip" });
  };

  const recomputePlan = (mode: DuplicateMode) => {
    if (!pending) return;
    setPending({ ...pending, mode, plan: previewImport(pending.backup, mode) });
  };

  const themeOptions: { value: ThemePreference; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { value: "dark", label: "Dark", icon: Moon },
    { value: "light", label: "Light", icon: Sun },
    { value: "system", label: "System", icon: Monitor },
  ];

  const densityOptions: { value: DensityPreference; label: string; hint: string }[] = [
    { value: "comfortable", label: "Comfortable", hint: "Larger cards with more breathing room" },
    { value: "compact", label: "Compact", hint: "Denser grid, more bookmarks per screen" },
  ];

  return (
    <div className="max-w-2xl space-y-5">
      <Section title="Appearance" description="Customize how MyBookmarks looks and behaves.">
        <div className="space-y-4">
          <div>
            <span className={labelCls}>Theme</span>
            <div className="flex gap-2">
              {themeOptions.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  onClick={() => updateSettings({ theme: value })}
                  className={cx(
                    "flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                    settings.theme === value
                      ? "border-indigo-500 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                      : "border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                  {settings.theme === value && <Check className="h-3.5 w-3.5" />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className={labelCls} htmlFor="default-view">Default landing page</label>
            <select
              id="default-view"
              className={inputCls}
              value={settings.defaultView}
              onChange={(e) => updateSettings({ defaultView: e.target.value })}
            >
              <option value="/">Dashboard</option>
              <option value="/bookmarks">All Bookmarks</option>
              <option value="/favorites">Favorites</option>
              <option value="/recent">Recently Added</option>
              <option value="/categories">Categories</option>
            </select>
          </div>

          <div>
            <span className={labelCls}>Card density</span>
            <div className="grid gap-2 sm:grid-cols-2">
              {densityOptions.map((o) => (
                <button
                  key={o.value}
                  onClick={() => updateSettings({ density: o.value })}
                  className={cx(
                    "rounded-lg border p-3 text-left transition-colors",
                    settings.density === o.value
                      ? "border-indigo-500 bg-indigo-500/5"
                      : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-700 dark:hover:border-zinc-600"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{o.label}</span>
                    {settings.density === o.value && <Check className="h-4 w-4 text-indigo-500" />}
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{o.hint}</p>
                </button>
              ))}
            </div>
          </div>

          <label className="flex cursor-pointer items-center justify-between rounded-lg border border-zinc-200 p-3 dark:border-zinc-700">
            <span>
              <span className="block text-sm font-medium">Show descriptions</span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                Display bookmark descriptions on cards
              </span>
            </span>
            <input
              type="checkbox"
              checked={settings.showDescriptions}
              onChange={(e) => updateSettings({ showDescriptions: e.target.checked })}
              className="h-4 w-4 accent-indigo-600"
            />
          </label>
        </div>
      </Section>

      <Section title="Backup & Restore" description="Export a full JSON backup or import one.">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={exportBackup}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <Download className="h-4 w-4" /> Export backup
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <Upload className="h-4 w-4" /> Import backup…
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleFile(f);
              e.target.value = "";
            }}
          />
        </div>
      </Section>

      <Section title="Danger Zone" description="Irreversible actions.">
        <button
          onClick={() => setConfirmClear(true)}
          className="flex items-center gap-1.5 rounded-lg border border-red-300 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-red-500/40 dark:text-red-400 dark:hover:bg-red-500/10"
        >
          <Trash2 className="h-4 w-4" /> Clear all data
        </button>
      </Section>

      {/* Import preview modal */}
      <Modal
        open={pending !== null}
        onClose={() => setPending(null)}
        title="Import backup"
        wide
        footer={
          <>
            <button
              onClick={() => setPending(null)}
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (!pending) return;
                const result = confirmImport(pending.plan, pending.mode);
                if (result.ok) setPending(null);
              }}
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Import now
            </button>
          </>
        }
      >
        {pending && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ["Bookmarks", pending.plan.totalBookmarks],
                ["Categories", pending.plan.totalCategories],
                ["Duplicate bookmarks", pending.plan.duplicateBookmarks],
                ["Duplicate categories", pending.plan.duplicateCategories],
              ].map(([label, value]) => (
                <div key={label as string} className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800/60">
                  <div className="text-lg font-bold tabular-nums">{value}</div>
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{label}</div>
                </div>
              ))}
            </div>

            {pending.plan.invalidUrlsSkipped > 0 && (
              <p className="text-xs text-amber-600 dark:text-amber-400">
                {pending.plan.invalidUrlsSkipped} item(s) with invalid or unsafe URLs will be skipped.
              </p>
            )}

            {pending.plan.duplicateBookmarks > 0 && (
              <div>
                <span className={labelCls}>How should duplicate bookmarks be handled?</span>
                <div className="flex gap-2">
                  {(["skip", "overwrite"] as DuplicateMode[]).map((m) => (
                    <button
                      key={m}
                      onClick={() => recomputePlan(m)}
                      className={cx(
                        "flex-1 rounded-lg border px-3 py-2 text-sm font-medium capitalize transition-colors",
                        pending.mode === m
                          ? "border-indigo-500 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                          : "border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
                      )}
                    >
                      {m === "skip" ? "Skip duplicates" : "Overwrite duplicates"}
                    </button>
                  ))}
                </div>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {pending.mode === "skip"
                    ? `${pending.plan.bookmarksToAdd.length} bookmarks will be added.`
                    : `${pending.plan.bookmarksToUpdate.length} duplicates will be overwritten, ${pending.plan.bookmarksToAdd.length} added.`}
                </p>
              </div>
            )}

            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Exported {new Date(pending.backup.exportedAt).toLocaleString()} · schema v
              {pending.backup.version}
            </p>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={confirmClear}
        onClose={() => setConfirmClear(false)}
        onConfirm={clearAllData}
        title="Clear all data?"
        confirmLabel="Clear everything"
        message="This permanently deletes all bookmarks, categories, and settings, then restores the default seed data. This cannot be undone."
      />
    </div>
  );
}
