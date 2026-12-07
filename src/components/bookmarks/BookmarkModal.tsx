import { useEffect, useMemo, useState } from "react";
import { Modal } from "../common/Modal";
import { useDataStore } from "../../store/dataStore";
import { useUIStore } from "../../store/uiStore";
import { parseTags } from "../../utils/helpers";
import { safeUrl } from "../../services/storage/schemas";
import type { BookmarkDraft } from "../../types";

export function BookmarkModal() {
  const target = useUIStore((s) => s.bookmarkModal);
  const close = () => useUIStore.getState().openBookmarkModal(null);
  const categories = useDataStore((s) => s.categories);
  const bookmarks = useDataStore((s) => s.bookmarks);
  const saveBookmark = useDataStore((s) => s.saveBookmark);

  const editing = target !== null && target !== "new" ? target : null;
  const open = target !== null;

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [iconUrl, setIconUrl] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    if (editing) {
      setTitle(editing.title);
      setUrl(editing.url);
      setCategoryId(editing.categoryId);
      setDescription(editing.description ?? "");
      setTags(editing.tags.join(", "));
      setIconUrl(editing.iconUrl ?? "");
      setIsFavorite(editing.isFavorite);
    } else {
      setTitle("");
      setUrl("");
      setCategoryId(categories.find((c) => c.id !== "cat-uncategorized")?.id ?? categories[0]?.id ?? "");
      setDescription("");
      setTags("");
      setIconUrl("");
      setIsFavorite(false);
    }
    setErrors({});
  }, [open, editing, categories]);

  const duplicateWarning = useMemo(() => {
    if (!url.trim()) return null;
    const probe = safeUrl.safeParse(url);
    if (!probe.success) return null;
    const exists = bookmarks.some(
      (b) =>
        b.id !== editing?.id &&
        b.categoryId === categoryId &&
        b.url.replace(/\/+$/, "").toLowerCase() === url.trim().replace(/\/+$/, "").toLowerCase()
    );
    return exists ? "A bookmark with this URL already exists in the selected category." : null;
  }, [url, categoryId, bookmarks, editing]);

  const submit = () => {
    const nextErrors: Record<string, string> = {};
    if (!title.trim()) nextErrors.title = "Platform name is required.";
    const urlCheck = safeUrl.safeParse(url);
    if (!urlCheck.success) nextErrors.url = urlCheck.error.issues[0]?.message ?? "Invalid URL.";
    if (!categoryId) nextErrors.categoryId = "Select a category.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const draft: BookmarkDraft = {
      title: title.trim(),
      url: url.trim(),
      description: description.trim() || undefined,
      categoryId,
      tags: parseTags(tags),
      iconUrl: iconUrl.trim() || undefined,
      isFavorite,
    };
    const result = saveBookmark(editing?.id ?? null, draft);
    if (result.ok) close();
  };

  const inputCls =
    "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";
  const labelCls = "mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400";

  return (
    <Modal
      open={open}
      onClose={close}
      title={editing ? "Edit Bookmark" : "Add Bookmark"}
      wide
      footer={
        <>
          <button
            onClick={close}
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {editing ? "Save changes" : "Add bookmark"}
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="bm-title">Platform name</label>
            <input
              id="bm-title"
              className={inputCls}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. GitHub"
            />
            {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
          </div>
          <div>
            <label className={labelCls} htmlFor="bm-url">Website URL</label>
            <input
              id="bm-url"
              className={inputCls}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              inputMode="url"
            />
            {errors.url && <p className="mt-1 text-xs text-red-500">{errors.url}</p>}
            {duplicateWarning && (
              <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">{duplicateWarning}</p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="bm-category">Category</label>
            <select
              id="bm-category"
              className={inputCls}
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {errors.categoryId && <p className="mt-1 text-xs text-red-500">{errors.categoryId}</p>}
          </div>
          <div>
            <label className={labelCls} htmlFor="bm-icon">Custom icon URL (optional)</label>
            <input
              id="bm-icon"
              className={inputCls}
              value={iconUrl}
              onChange={(e) => setIconUrl(e.target.value)}
              placeholder="https://…/icon.png"
            />
          </div>
        </div>

        <div>
          <label className={labelCls} htmlFor="bm-desc">Description</label>
          <textarea
            id="bm-desc"
            className={inputCls}
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What is this platform used for?"
          />
        </div>

        <div>
          <label className={labelCls} htmlFor="bm-tags">Tags (comma separated)</label>
          <input
            id="bm-tags"
            className={inputCls}
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="jobs, remote, developer"
          />
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <input
            type="checkbox"
            checked={isFavorite}
            onChange={(e) => setIsFavorite(e.target.checked)}
            className="h-4 w-4 rounded border-zinc-300 accent-indigo-600"
          />
          Add to favorites
        </label>
      </div>
    </Modal>
  );
}
