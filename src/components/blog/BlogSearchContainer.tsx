"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { BlogSummary } from "@/lib/blog";
import BlogCard from "./BlogCard";
import styles from "./BlogSearchContainer.module.css";

const PAGE_SIZE = 12;

interface BlogSearchContainerProps {
  initialBlogs: BlogSummary[];
  currentPage?: number;
}

const CATEGORIES = [
  "All",
  "CityUHK MBA",
  "GMAT",
  "GRE",
  "CAT",
  "MBA Admissions",
  "Interview Prep",
  "Study Plan",
  "Success Stories",
];

export default function BlogSearchContainer({
  initialBlogs,
  currentPage = 1,
}: BlogSearchContainerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredBlogs = useMemo(() => {
    let result = initialBlogs;

    // Filter by Category
    if (selectedCategory !== "All") {
      result = result.filter((b) => {
        const cat = b.category?.toLowerCase() || "";
        const tags = (b.tags || []).map((t) => t.toLowerCase());
        const selected = selectedCategory.toLowerCase();

        if (selected === "cityuhk mba")
          return cat.includes("cityuhk") || cat.includes("mba awareness") || cat.includes("mba destination") || tags.some((t) => t.includes("cityuhk") || t.includes("hong kong"));
        if (selected === "gmat") return cat.includes("gmat") || tags.some((t) => t.includes("gmat"));
        if (selected === "gre") return cat.includes("gre") || tags.some((t) => t.includes("gre"));
        if (selected === "cat") return cat.includes("cat") || tags.some((t) => t.includes("cat"));
        if (selected === "mba admissions")
          return cat.includes("mba") || cat.includes("admission") || tags.some((t) => t.includes("admission"));
        if (selected === "interview prep")
          return cat.includes("interview") || tags.some((t) => t.includes("interview"));
        if (selected === "study plan")
          return cat.includes("plan") || cat.includes("timeline") || tags.some((t) => t.includes("plan"));
        if (selected === "success stories")
          return cat.includes("stori") || cat.includes("topper") || tags.some((t) => t.includes("stori"));
        return cat.includes(selected);
      });
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.excerpt.toLowerCase().includes(q) ||
          (b.tags && b.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    return result;
  }, [initialBlogs, selectedCategory, searchQuery]);

  const isFiltered = searchQuery.trim().length > 0 || selectedCategory !== "All";
  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / PAGE_SIZE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const pageStart = (safePage - 1) * PAGE_SIZE;

  const displayedBlogs = isFiltered
    ? filteredBlogs.slice(0, visibleCount)
    : filteredBlogs.slice(pageStart, pageStart + PAGE_SIZE);

  const pageHref = (page: number) => (page <= 1 ? "/blogs" : `/blogs?page=${page}`);

  return (
    <div className={styles.container}>
      {/* Search Bar */}
      <div className={styles.searchWrapper}>
        <div className={styles.searchBar}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search 100+ GMAT, GRE, CAT strategies, mock tests, and interview guides..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(12);
            }}
          />
          {searchQuery && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className={styles.categoryRow}>
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              className={`${styles.categoryPill} ${isActive ? styles.activePill : ""}`}
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleCount(12);
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className={styles.resultsMeta}>
        Showing{" "}
        <strong>
          {isFiltered
            ? displayedBlogs.length
            : `${filteredBlogs.length === 0 ? 0 : pageStart + 1}–${pageStart + displayedBlogs.length}`}
        </strong>{" "}
        of <strong>{filteredBlogs.length}</strong> articles
        {searchQuery && <span> for &ldquo;{searchQuery}&rdquo;</span>}
      </div>

      {/* Blog Cards Grid */}
      {displayedBlogs.length > 0 ? (
        <div className={styles.grid}>
          {displayedBlogs.map((blog, idx) => (
            <BlogCard key={`${blog.slug}-${idx}`} blog={blog} index={idx} priority={idx < 4} />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📚</div>
          <h3 className={styles.emptyTitle}>No Articles Found</h3>
          <p className={styles.emptyText}>
            We couldn&apos;t find any articles matching your search criteria. Try a different query or select another category.
          </p>
          <button
            type="button"
            className={styles.resetBtn}
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Crawlable Pagination (Archive Mode) or Load More (Filtered Mode) */}
      {!isFiltered && totalPages > 1 ? (
        <nav aria-label="Blog pagination" className={styles.paginationNav}>
          {safePage > 1 && (
            <Link href={pageHref(safePage - 1)} className={styles.pageLink}>
              ← Previous
            </Link>
          )}
          <div className={styles.pageNumbers}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) =>
              page === safePage ? (
                <span key={page} aria-current="page" className={`${styles.pageNum} ${styles.activePage}`}>
                  {page}
                </span>
              ) : (
                <Link key={page} href={pageHref(page)} className={styles.pageNum}>
                  {page}
                </Link>
              )
            )}
          </div>
          {safePage < totalPages && (
            <Link href={pageHref(safePage + 1)} className={styles.pageLink}>
              Next →
            </Link>
          )}
        </nav>
      ) : (
        isFiltered &&
        visibleCount < filteredBlogs.length && (
          <div className={styles.loadMoreWrapper}>
            <button
              type="button"
              className={styles.loadMoreBtn}
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            >
              Load More Articles ({filteredBlogs.length - visibleCount} remaining)
            </button>
          </div>
        )
      )}
    </div>
  );
}
