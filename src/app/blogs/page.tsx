import { Metadata } from "next";
import { getAllBlogSummaries } from "@/lib/blog";
import BlogSearchContainer from "@/components/blog/BlogSearchContainer";
import { blogsMetadata, blogsJsonLd } from "./schema";
import styles from "./blogs.module.css";

export const revalidate = 3600; // Revalidate cache every hour

export async function generateMetadata({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const resolved = searchParams ? await searchParams : {};
  const parsed = Number.parseInt(resolved.page || "1", 10);
  const page = Number.isFinite(parsed) && parsed > 1 ? parsed : 1;

  if (page === 1) {
    return blogsMetadata;
  }

  return {
    ...blogsMetadata,
    title: `MBA Preparation Blog — Page ${page} | MBA Wizards`,
    alternates: {
      canonical: `https://www.mbawizards.co.in/blogs?page=${page}`,
    },
  };
}

export default async function BlogsPage({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string }>;
}) {
  const blogs = await getAllBlogSummaries();
  const resolved = searchParams ? await searchParams : {};
  const parsed = Number.parseInt(resolved.page || "1", 10);
  const currentPage = Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogsJsonLd) }}
      />
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
        <div className="container">
          <div className={styles.heroContent}>
            <span className={styles.preTitle}>MBA Wizards Knowledge Base</span>
            <h1 className={styles.title}>
              Expert Insights, Test Strategies &amp; <span className={styles.titleHighlight}>Admissions Playbooks</span>
            </h1>
            <p className={styles.subtitle}>
              Browse over 100+ in-depth articles, GMAT Focus frameworks, CAT interview tips, and top business school case studies authored by IIT Roorkee mentors.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Search & Filterable Grid */}
      <section className={styles.contentSection}>
        <div className="container">
          <BlogSearchContainer initialBlogs={blogs} currentPage={currentPage} />
        </div>
      </section>
    </main>
    </>
  );
}
