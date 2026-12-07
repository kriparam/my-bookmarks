import { beforeEach, describe, expect, it } from "vitest";
import {
  applyImport,
  backupToJson,
  buildBackup,
  parseImportText,
  planImport,
} from "../services/importExportService";
import { buildSeedBookmarks } from "../data/seedBookmarks";
import { buildSeedCategories } from "../data/seedCategories";
import { UNCATEGORIZED_ID } from "../constants/icons";
import { DEFAULT_SETTINGS, type AppBackup } from "../types";

const bookmarks = buildSeedBookmarks();
const categories = buildSeedCategories();

function makeBackup(overrides: Partial<AppBackup> = {}): AppBackup {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    bookmarks: [],
    categories: [],
    settings: { ...DEFAULT_SETTINGS },
    ...overrides,
  };
}

beforeEach(() => {
  // nothing needed; pure functions
});

describe("import/export", () => {
  it("builds and serializes a valid backup", () => {
    const backup = buildBackup(bookmarks.slice(0, 3), categories, DEFAULT_SETTINGS);
    const text = backupToJson(backup);
    const parsed = parseImportText(text);
    expect(parsed.ok).toBe(true);
  });

  it("rejects invalid JSON", () => {
    const res = parseImportText("not json{");
    expect(res.ok).toBe(false);
  });

  it("rejects schema-invalid backups", () => {
    const res = parseImportText(JSON.stringify({ hello: "world" }));
    expect(res.ok).toBe(false);
  });

  it("plans import with duplicate detection (skip)", () => {
    const existing = bookmarks.slice(0, 5);
    const incoming = [
      { ...bookmarks[0] }, // exact duplicate (same url + category)
      { ...bookmarks[1], id: "new-1", url: "https://brand-new.example.com" },
    ];
    const backup = makeBackup({ bookmarks: incoming });
    const plan = planImport(backup, existing, categories, "skip");
    expect(plan.duplicateBookmarks).toBe(1);
    expect(plan.bookmarksToAdd).toHaveLength(1);
  });

  it("plans import with overwrite mode", () => {
    const existing = bookmarks.slice(0, 5);
    const incoming = [{ ...bookmarks[0], title: "Renamed" }];
    const backup = makeBackup({ bookmarks: incoming });
    const plan = planImport(backup, existing, categories, "overwrite");
    expect(plan.bookmarksToUpdate).toHaveLength(1);
    expect(plan.bookmarksToAdd).toHaveLength(0);
  });

  it("skips unsafe URLs during planning", () => {
    const evil = {
      ...bookmarks[0],
      id: "evil",
      url: "javascript:alert(1)",
    };
    const plan = planImport(makeBackup({ bookmarks: [evil] }), [], categories);
    expect(plan.invalidUrlsSkipped).toBe(1);
    expect(plan.bookmarksToAdd).toHaveLength(0);
  });

  it("dedupes within the file itself", () => {
    const dup = { ...bookmarks[0], id: "dup" };
    const plan = planImport(
      makeBackup({ bookmarks: [bookmarks[0], dup] }),
      [],
      categories
    );
    expect(plan.totalBookmarks).toBe(1);
    expect(plan.invalidUrlsSkipped).toBe(1);
  });

  it("detects duplicate categories by name", () => {
    const backup = makeBackup({ categories: [categories[1], { ...categories[1], id: "cat-new", name: "  ai & ml " }] });
    const plan = planImport(backup, [], categories);
    expect(plan.duplicateCategories).toBe(1);
    expect(plan.categoriesToAdd).toHaveLength(1);
  });

  it("applyImport merges without losing existing data", () => {
    const existing = bookmarks.slice(0, 3);
    const incoming = [
      { ...bookmarks[0], id: "imp-1", title: "Imported Same" },
      { ...bookmarks[10], id: "imp-2", url: "https://imported.example.com" },
    ];
    const plan = planImport(makeBackup({ bookmarks: incoming }), existing, categories, "overwrite");
    const { bookmarks: merged, result } = applyImport(plan, existing, categories, UNCATEGORIZED_ID);
    expect(result.updatedBookmarks).toBe(1);
    expect(result.addedBookmarks).toBe(1);
    expect(merged).toHaveLength(4);
    expect(merged.find((b) => b.id === "imp-1")?.title).toBe("Imported Same");
  });

  it("remaps imported bookmarks with unknown categoryId", () => {
    const orphan = { ...bookmarks[0], id: "orphan-1", categoryId: "cat-nonexistent" };
    const plan = planImport(makeBackup({ bookmarks: [orphan] }), [], categories, "skip");
    const { bookmarks: merged } = applyImport(plan, [], categories, UNCATEGORIZED_ID);
    expect(merged[0].categoryId).toBe(UNCATEGORIZED_ID);
  });
});
