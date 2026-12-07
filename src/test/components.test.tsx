import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { BookmarkCard } from "../components/bookmarks/BookmarkCard";
import type { Bookmark, Category } from "../types";
import { useDataStore } from "../store/dataStore";

const category: Category = {
  id: "cat-a",
  name: "Dev Tools",
  icon: "code",
  color: "blue",
  createdAt: "",
  updatedAt: "",
};

const bookmark: Bookmark = {
  id: "b1",
  title: "GitHub",
  url: "https://github.com",
  description: "Code hosting platform",
  categoryId: "cat-a",
  tags: ["git"],
  isFavorite: false,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

function renderCard(b: Bookmark = bookmark) {
  useDataStore.setState({
    bookmarks: [b],
    categories: [category],
    settings: { theme: "dark", defaultView: "/", density: "comfortable", showDescriptions: true },
    initialized: true,
  });
  return render(
    <MemoryRouter>
      <BookmarkCard bookmark={b} category={category} />
    </MemoryRouter>
  );
}

describe("BookmarkCard", () => {
  it("renders title, url, description and category", () => {
    renderCard();
    expect(screen.getByText("GitHub")).toBeInTheDocument();
    expect(screen.getByText("https://github.com")).toBeInTheDocument();
    expect(screen.getByText("Code hosting platform")).toBeInTheDocument();
    expect(screen.getByText("Dev Tools")).toBeInTheDocument();
  });

  it("external link uses secure attributes", () => {
    renderCard();
    const link = screen.getAllByRole("link")[0];
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("toggles favorite on star click", () => {
    const { unmount } = renderCard();
    fireEvent.click(screen.getByLabelText("Add to favorites"));
    expect(useDataStore.getState().bookmarks[0].isFavorite).toBe(true);
    unmount();
    renderCard({ ...bookmark, isFavorite: true });
    expect(screen.getByLabelText("Remove from favorites")).toBeInTheDocument();
  });

  it("hides description when showDescriptions is false", () => {
    useDataStore.setState({
      bookmarks: [bookmark],
      categories: [category],
      settings: { theme: "dark", defaultView: "/", density: "comfortable", showDescriptions: false },
      initialized: true,
    });
    render(
      <MemoryRouter>
        <BookmarkCard bookmark={bookmark} category={category} />
      </MemoryRouter>
    );
    expect(screen.queryByText("Code hosting platform")).not.toBeInTheDocument();
  });
});
