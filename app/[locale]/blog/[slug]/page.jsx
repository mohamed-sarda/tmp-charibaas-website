import PageHero from '@/components/shared/PageHero';
import { Calendar } from 'lucide-react';

export default async function BlogDetails(props) {
  const { params } = await props;
  const param = await params;
  const slug = param?.slug;

  let blog = null;
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BLOGS_API_URL}/${slug}`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      const text = await res.text();
      return (
        <div className="container py-40">
          <h2 className="text-2xl font-semibold">Error fetching blog</h2>
          <p className="mt-4 text-sm text-red-600">
            Status: {res.status} {res.statusText}
          </p>
          <pre className="mt-2 whitespace-pre-wrap">{text}</pre>
        </div>
      );
    }

    try {
      const tmpBlog = await res.json();
      blog = tmpBlog[0];
    } catch (e) {
      const text = await res.text();
      return (
        <div className="container py-40">
          <h2 className="text-2xl font-semibold">Invalid JSON response</h2>
          <pre className="mt-2 whitespace-pre-wrap">{text}</pre>
        </div>
      );
    }
  } catch (err) {
    return (
      <div className="container py-40">
        <h2 className="text-2xl font-semibold">Network error</h2>
        <pre className="mt-2 whitespace-pre-wrap">{String(err)}</pre>
      </div>
    );
  }

  if (!blog || blog.length === 0) {
    return (
      <div className="container py-40">
        <h2 className="text-2xl font-semibold">Blog not found</h2>
      </div>
    );
  }
  const title = blog.title || '';
  const image = blog.featuredImage || '';
  const date = blog.updatedAt || blog.createdAt || '';

  const html = blog.content?.html;

  if (blog)
    return (
      <main>
        <PageHero title={title} />
        <article className="relative pb-150">
          <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            <div className="relative h-[60vh] min-h-[500px] overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-transparent z-10" />
              <img src={image} alt={title} className="w-full h-full object-cover" />

              <div className="absolute inset-0 z-20 flex items-end">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-20 max-w-4xl">
                  <div className="inline-block px-4 py-1.5 bg-blue-500/90 rounded-full text-white text-sm font-medium mb-4">
                    {blog.websiteLabel}
                  </div>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                    {title}
                  </h1>
                  <div className="flex items-center gap-2 text-white/90 backdrop-blur-lg py-2 px-4 rounded-2xl border border-gray/40 shadow-lg w-fit">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">
                      {new Date(date).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-30 pb-20">
              <div className="max-w-7xl mx-auto">
                {/* Article Card */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
                  {/* Article Content */}
                  <div className="p-6 sm:px-12 sm:py-4">
                    <article className="blog-content" dangerouslySetInnerHTML={{ __html: html }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>
    );
}
