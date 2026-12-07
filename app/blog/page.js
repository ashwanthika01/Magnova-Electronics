import Link from 'next/link';
import Icon from '@/components/Icon';
import SubscribeForm from '@/components/SubscribeForm';
import { Banner, Crumbs } from '@/components/PageBanner';
import { getDb } from '@/lib/db';
import { BLOG_CATEGORIES } from '@/lib/data';
import { syncNewBlogNotifications } from '@/lib/newsletter';

export const metadata = {
  title: 'Blog | Magnetics Engineering Insights & Application Notes',
  description:
    'Read technical articles, core material guides, thermal management strategies, EMI suppression notes, and industry updates from Magnova Electronics.',
  keywords: [
    'Magnova Electronics Blog',
    'Toroidal Core Material Selection',
    'High Frequency Magnetics Thermal Management',
    'Common Mode Choke EMI Reduction',
    'Transformer PPAP & Quality Standards',
    'Power Electronics Application Notes',
  ],
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Magnova Blog | Technical Insights & Magnetics Application Notes',
    description:
      'In-depth engineering guides on toroidal transformers, ferrite core materials, EMI filtering, and power electronics design from Magnova Electronics.',
    url: '/blog',
    type: 'website',
    images: [
      {
        url: '/images/banner-toroid.jpg',
        width: 1200,
        height: 630,
        alt: 'Magnova Electronics Technical Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Magnova Blog | Technical Insights & Magnetics Application Notes',
    description:
      'Technical articles and application notes on toroidal transformers, inductors, and custom magnetics.',
    images: ['/images/banner-toroid.jpg'],
  },
};
export const dynamic = 'force-dynamic';

const PER = 6;
const ICONS = ['layers', 'gear', 'cpu', 'wrench', 'factory', 'trend', 'chat'];
const fmtDate = (d) =>
  new Date(d + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });

const FALLBACK_POSTS = [
  {
    id: 1,
    slug: 'selecting-right-toroidal-core-material',
    title: 'How to Select the Right Toroidal Core Material for Power Applications',
    category: BLOG_CATEGORIES[0] || 'Product Knowledge',
    excerpt:
      'Compare Silicon Steel, Ferrite, Sendust, and Nanocrystalline cores across frequency, saturation flux density, and thermal efficiency.',
    image: '/images/banner-toroid.jpg',
    published_at: '2026-11-12',
    read_minutes: 5,
  },
  {
    id: 2,
    slug: 'thermal-management-in-high-frequency-magnetics',
    title: 'Thermal Management Strategies in High-Frequency Transformers & Inductors',
    category: BLOG_CATEGORIES[1] || 'Design & Engineering',
    excerpt:
      'Practical techniques to minimize copper eddy-current losses, core heating, and hotspot rise in compact SMPS and EV magnetics.',
    image: '/images/hero-products.jpg',
    published_at: '2026-10-28',
    read_minutes: 6,
  },
  {
    id: 3,
    slug: 'ppap-readiness-for-custom-magnetic-components',
    title: 'PPAP Readiness Checklist for Custom Magnetic Components',
    category: BLOG_CATEGORIES[2] || 'Quality & Standards',
    excerpt:
      'Key steps from DFMEA and Control Plan preparation to MSA and Cp/Cpk capability studies for hassle-free OEM production approval.',
    image: '/images/cap-manufacturing.jpg',
    published_at: '2026-10-10',
    read_minutes: 4,
  },
  {
    id: 4,
    slug: 'reducing-emi-with-common-mode-chokes',
    title: 'Reducing Conducted EMI with Custom Common Mode Chokes',
    category: BLOG_CATEGORIES[0] || 'Product Knowledge',
    excerpt:
      'Understanding differential vs. common-mode noise suppression and winding techniques for industrial drives and power supplies.',
    image: '/images/toroidal-2.jpg',
    published_at: '2026-09-22',
    read_minutes: 5,
  },
];

const MOBILE_BLOG_CSS = `
  @media (max-width: 768px) {
    .bl-sec {
      padding-top: 18px !important;
      overflow-x: hidden;
    }

    .bl-sec .bl {
      display: grid !important;
      grid-template-columns: minmax(0, 1fr) !important;
      gap: 16px !important;
    }

    .bl-sec .bl > * {
      min-width: 0;
    }

    .bl-sec .cat {
      display: flex !important;
      flex-direction: row !important;
      align-items: center;
      gap: 8px !important;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      padding: 10px 12px !important;
      border-radius: 12px !important;
    }

    .bl-sec .cat::-webkit-scrollbar {
      display: none;
    }

    .bl-sec .cat h3 {
      display: none !important;
    }

    .bl-sec .cat a {
      flex: 0 0 auto !important;
      white-space: nowrap;
      display: inline-flex !important;
      align-items: center;
      gap: 6px;
      padding: 7px 12px !important;
      margin: 0 !important;
      border-radius: 999px !important;
      font-size: 12.5px !important;
      border: 1.5px solid #ecc6a8 !important;
      background: #fffaf5;
    }

    .bl-sec .cat a.on {
      background: var(--orange, #eb5e01) !important;
      border-color: var(--orange, #eb5e01) !important;
      color: #ffffff !important;
    }

    .bl-sec .row {
      flex-direction: column !important;
      align-items: stretch !important;
      gap: 10px !important;
      margin-bottom: 14px !important;
    }

    .bl-sec .row .h2 {
      font-size: 20px !important;
    }

    .bl-sec .search {
      width: 100% !important;
      max-width: 100% !important;
      display: flex !important;
    }

    .bl-sec .search input {
      flex: 1;
      min-width: 0;
    }

    .bl-sec .grid.g3 {
      display: grid !important;
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      gap: 10px !important;
    }

    .bl-sec .post {
      display: flex !important;
      flex-direction: column !important;
      min-width: 0;
      border-radius: 12px !important;
      overflow: hidden;
    }

    .bl-sec .post img {
      width: 100% !important;
      height: 112px !important;
      object-fit: cover !important;
    }

    .bl-sec .post .bd {
      padding: 10px !important;
      display: flex !important;
      flex-direction: column !important;
      flex: 1 !important;
    }

    .bl-sec .post .bd h3 {
      font-size: 13.5px !important;
      line-height: 1.32 !important;
      margin: 0 0 6px !important;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .bl-sec .post .bd p {
      font-size: 12px !important;
      line-height: 1.4 !important;
      margin: 0 0 10px !important;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .bl-sec .post .meta {
      margin-top: auto !important;
      padding-top: 8px !important;
      border-top: 1px solid #f3dfd0;
      display: flex !important;
      flex-wrap: wrap !important;
      align-items: center !important;
      gap: 4px 8px !important;
      font-size: 11px !important;
    }

    .bl-sec .post .meta b {
      width: 100%;
      margin-left: 0 !important;
      margin-top: 2px;
      font-size: 11.5px !important;
    }

    .bl-sec .cta .wrap.sub {
      padding: 18px 16px !important;
      flex-direction: column !important;
      align-items: stretch !important;
      text-align: left !important;
      gap: 12px !important;
    }

    .bl-sec .cta .wrap.sub h2 {
      font-size: 19px !important;
    }
  }
`;

export default async function Blog({ searchParams }) {
  const sp = await searchParams;
  const cat = BLOG_CATEGORIES.includes(sp?.category) ? sp.category : '';
  const q = (sp?.q || '').trim();
  const page = Math.max(1, parseInt(sp?.page, 10) || 1);

  let posts = [];
  let total = 0;

  try {
    const where = [];
    const args = [];
    if (cat) {
      where.push('category=?');
      args.push(cat);
    }
    if (q) {
      where.push('(title LIKE ? OR excerpt LIKE ?)');
      args.push(`%${q}%`, `%${q}%`);
    }
    const W = where.length ? 'WHERE ' + where.join(' AND ') : '';

    const db = await getDb();

    try {
      await syncNewBlogNotifications();
    } catch (syncErr) {
      console.error('Newsletter sync skipped on serverless runtime:', syncErr);
    }

    const countRow = await db.prepare(`SELECT COUNT(*) c FROM blog_posts ${W}`).get(...args);
    total = Number(countRow?.c || 0);
    posts = await db
      .prepare(`SELECT * FROM blog_posts ${W} ORDER BY published_at DESC LIMIT ? OFFSET ?`)
      .all(...args, PER, (page - 1) * PER);
  } catch (err) {
    console.error('Blog DB unavailable on serverless runtime, using fallback posts:', err);
    const filtered = FALLBACK_POSTS.filter((p) => {
      const matchCat = !cat || p.category === cat;
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(q.toLowerCase());
      return matchCat && matchQ;
    });
    total = filtered.length;
    posts = filtered.slice((page - 1) * PER, page * PER);
  }

  const pages = Math.max(1, Math.ceil(total / PER));

  const href = (o) => {
    const p = new URLSearchParams({
      ...(cat && { category: cat }),
      ...(q && { q }),
      ...o,
    });
    return `/blog?${p}`;
  };

  return (
    <>
      <Banner
        title="Magnova Blog"
        sub="Technical Insights | Application Notes | Industry Updates"
      />
      <Crumbs trail={[['Blog']]} />
      <section className="sec bl-sec">
        <div className="wrap bl">
          <aside className="card box cat" style={{ marginTop: 0 }}>
            <h3>Blog Categories</h3>
            <Link href="/blog" className={!cat ? 'on' : ''}>
              <Icon name="grid" size={18} />
              All Articles
            </Link>
            {BLOG_CATEGORIES.map((c, i) => (
              <Link
                key={c}
                href={href({ category: c, page: 1 }).replace(/&?page=1/, '')}
                className={cat === c ? 'on' : ''}
              >
                <Icon name={ICONS[i]} size={18} />
                {c}
              </Link>
            ))}
          </aside>

          <div>
            <div className="row" style={{ marginBottom: 18 }}>
              <h2 className="h2" style={{ margin: 0 }}>
                Latest Articles
              </h2>
              <form className="search" action="/blog">
                {cat && <input type="hidden" name="category" value={cat} />}
                <input name="q" defaultValue={q} placeholder="Search articles..." />
                <button aria-label="Search">
                  <Icon name="search" size={17} className="" />
                </button>
              </form>
            </div>

            {posts.length ? (
              <div className="grid g3">
                {posts.map((p) => (
                  <Link href={`/blog/${p.slug}`} key={p.id} className="card post">
                    <img src={p.image} alt={p.title} />
                    <div className="bd">
                      <h3>{p.title}</h3>
                      <p>{p.excerpt}</p>
                      <div className="meta">
                        <span>
                          <Icon name="calendar" size={13} className="" /> {fmtDate(p.published_at)}
                        </span>
                        <span>
                          <Icon name="clock" size={13} className="" /> {p.read_minutes} min read
                        </span>
                        <b style={{ marginLeft: 'auto', color: 'var(--orange)' }}>Read More ›</b>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p>No articles found.</p>
            )}

            {pages > 1 && (
              <div className="pg">
                {Array.from({ length: pages }, (_, i) => i + 1).map((n) =>
                  n === page ? (
                    <span key={n} className="on">
                      {n}
                    </span>
                  ) : (
                    <Link key={n} href={href({ page: n })}>
                      {n}
                    </Link>
                  )
                )}
              </div>
            )}
          </div>
        </div>

        <div className="wrap" style={{ marginTop: 34 }}>
          <div className="cta" style={{ borderRadius: 14 }}>
            <div className="wrap sub" style={{ padding: 24 }}>
              <Icon name="mail" size={38} className="" />
              <div>
                <h2 style={{ fontStyle: 'normal', fontSize: 24 }}>Subscribe to Our Blog</h2>
                <p>
                  Get the latest technical articles, application notes and industry updates from
                  Magnova.
                </p>
              </div>
              <SubscribeForm />
            </div>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{ __html: MOBILE_BLOG_CSS }} />
      </section>
    </>
  );
}