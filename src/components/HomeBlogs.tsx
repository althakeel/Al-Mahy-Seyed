import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { listRecentBlogSummariesFromMongo, loadDevelopmentFallbackBlogs } from "@/lib/blogs-server";
import { homepageContent } from "@/lib/homepage-content";
import { translations, type Locale } from "@/lib/translations";
import BlogArticleCard, { ArrowIcon } from "./blogs/BlogArticleCard";
import { FeatureIcon } from "./ServiceShowcaseBlock";

async function BlogShowcase({ locale }: { locale: Locale }) {
  await connection();
  const blogs = await listRecentBlogSummariesFromMongo(undefined, 3).catch(async () => {
    const fallback = await loadDevelopmentFallbackBlogs();
    if (!fallback) {
      console.warn("Homepage blog summaries unavailable");
      return [];
    }
    return fallback.sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt).slice(0, 3);
  });
  const ar = locale === "ar";
  const populated = blogs.length > 0;
  const label = populated
    ? ar ? "عرض جميع المقالات" : "View All Blogs"
    : ar ? "استكشف مقالاتنا" : "Explore Our Blogs";

  return (
    <section aria-labelledby="home-blogs-title" className="bg-[#F3F1EE] px-4 py-10 text-[#160A0A] md:px-8 md:py-12">
      <div className="mx-auto max-w-[1250px] text-center">
        {populated ? (
          <div aria-hidden className="mx-auto mb-5 h-px w-16 bg-[#B38D42]" />
        ) : (
          <div aria-hidden className="mb-4 inline-flex rounded-full border border-[#B38D42]/30 bg-white p-3 text-[#B38D42] [&_svg]:size-7">
            <FeatureIcon type="document" />
          </div>
        )}
        <h2 id="home-blogs-title" className="text-3xl font-bold md:text-4xl">{translations[locale].blogs}</h2>
        <p className="mx-auto mt-3 max-w-2xl leading-7 text-[#160A0A]/75">{homepageContent[locale].blog}</p>
        {populated && (
          <div className="mt-8 grid auto-rows-fr gap-6 text-start md:grid-cols-2 lg:grid-cols-3">
            {blogs.map(blog => (
              <BlogArticleCard
                key={blog.id}
                blog={blog.image ? blog : { ...blog, image: "/assets/banner/blogs-hero.webp" }}
                locale={locale}
                lang={locale}
                isRTL={ar}
                className="min-w-0 break-words [&_h3]:line-clamp-none md:max-lg:last:odd:col-span-2 md:max-lg:last:odd:w-[calc(50%-0.75rem)] md:max-lg:last:odd:justify-self-center"
                readMoreLabel={ar ? "اقرأ المزيد" : "Read More"}
              />
            ))}
          </div>
        )}
        <Link
          href={`/${locale}/blogs`}
          className={`hero-btn-glow-solid ${populated ? "mt-9" : "mt-6"} inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md bg-[#B38D42] px-7 py-3 text-sm font-semibold text-white transition-all hover:gap-3 hover:bg-[#9A7635] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B38D42]`}
        >
          {label}
          <ArrowIcon isRTL={ar} />
        </Link>
      </div>
    </section>
  );
}

export default function HomeBlogs({ locale }: { locale: Locale }) {
  return (
    <Suspense fallback={null}>
      <BlogShowcase locale={locale} />
    </Suspense>
  );
}
