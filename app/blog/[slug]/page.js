import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Banner, Crumbs, Cta } from '@/components/PageBanner';
import { getDb } from '@/lib/db';
import { syncNewBlogNotifications } from '@/lib/newsletter';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;

  try {
    const db = await getDb();
    const p = await db.prepare('SELECT * FROM blog_posts WHERE slug=?').get(slug);

    if (!p) {
      return {
        title: 'Article Not Found',
        robots: { index: false, follow: false },
      };
    }

    const description =
      p.excerpt ||
      `Read ${p.title} — technical insights and magnetic component engineering notes from Magnova Electronics.`;
    const ogImage = p.image || '/images/banner-toroid.jpg';

    return {
      title: `${p.title} | ${p.category}`,
      description,
      keywords: [
        p.title,
        p.category,
        'Magnova Electronics Blog',
        'Magnetic Components Engineering',
        'Toroidal Transformers & Inductors',
      ],
      alternates: {
        canonical: `/blog/${p.slug}`,
      },
      openGraph: {
        title: `${p.title} | Magnova Electronics`,
        description,
        url: `/blog/${p.slug}`,
        type: 'article',
        publishedTime: p.published_at ? `${p.published_at}T00:00:00Z` : undefined,
        section: p.category,
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: p.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${p.title} | Magnova Electronics`,
        description,
        images: [ogImage],
      },
    };
  } catch (err) {
    console.error('Error generating blog post metadata:', err);
    return {
      title: 'Magnova Blog | Technical Insights & Application Notes',
      alternates: {
        canonical: `/blog/${slug}`,
      },
    };
  }
}

export default async function Post({ params }) {
  const { slug } = await params;
  const db = await getDb();

  // Automatically notify subscribers if any newly added post hasn't been emailed yet
  await syncNewBlogNotifications();

  const p = await db.prepare('SELECT * FROM blog_posts WHERE slug=?').get(slug);
  if (!p) notFound();

  const ARTICLE_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: p.title,
    description: p.excerpt,
    image: p.image ? `https://www.magnovaelectronics.com${p.image}` : undefined,
    datePublished: p.published_at,
    articleSection: p.category,
    author: {
      '@type': 'Organization',
      name: 'Magnova Electronics',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Magnova Electronics',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.magnovaelectronics.com/images/icon.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.magnovaelectronics.com/blog/${p.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_SCHEMA) }}
      />
      <Banner title="Magnova Blog" sub={p.category} />
      <Crumbs trail={[['Blog', '/blog'], [p.title]]} />
      <article className="art">
        <h1 style={{ fontSize: 34 }}>{p.title}</h1>
        <div className="meta" style={{ marginTop: 8 }}>
          {new Date(p.published_at + 'T00:00:00').toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
          })}{' '}
          · {p.read_minutes} min read · {p.category}
        </div>
        <img src={p.image} alt={p.title} />
        <p>
          <b>{p.excerpt}</b>
        </p>
        {p.body.split('\n\n').map((t, i) => (
          <p key={i}>{t}</p>
        ))}
        <Link href="/blog" style={{ color: 'var(--orange)', fontWeight: 700 }}>
          ‹ Back to all articles
        </Link>
      </article>
      <Cta
        title="Have a Requirement?"
        text="Get in touch with our team for customised magnetic solutions."
      />
    </>
  );
}