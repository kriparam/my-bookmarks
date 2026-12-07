import { ConfirmDialog } from "../components/common/ConfirmDialog";
import { CommandPalette } from "../components/common/CommandPalette";
import { Toaster } from "../components/common/Toaster";
import { BookmarkModal } from "../components/bookmarks/BookmarkModal";
import { CategoryModal } from "../components/categories/CategoryModal";
import { DeleteCategoryDialog } from "../components/categories/DeleteCategoryDialog";
import { useDataStore } from "../store/dataStore";
import { useUIStore } from "../store/uiStore";

/** Global overlays: modals, dialogs, command palette, toasts. */
export function GlobalOverlays() {
  const deleteTarget = useUIStore((s) => s.deleteBookmarkTarget);
  const setDeleteTarget = useUIStore((s) => s.setDeleteBookmarkTarget);
  const removeBookmark = useDataStore((s) => s.removeBookmark);

  return (
    <>
      <BookmarkModal />
      <CategoryModal />
      <DeleteCategoryDialog />
      <CommandPalette />
      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) removeBookmark(deleteTarget.id);
        }}
        title="Delete bookmark?"
        confirmLabel="Delete"
        message={
          <>
            Permanently delete <span className="font-semibold">{deleteTarget?.title}</span>?
            This cannot be undone.
          </>
        }
      />
      <Toaster />
    </>
  );
}
