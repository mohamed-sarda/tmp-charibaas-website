import Image from 'next/image';
import Link from 'next/link';

function getSlug(item) {
  return item.slug || item.id || item.data?.slug || '';
}

function getTitle(item) {
  return item.title || item.data?.title || '';
}

function getImage(item) {
  return item.featuredImage || item.data?.thumbnail || '';
}

function getDescriptionSnippet(item, max = 150) {
  if (item.description) return item.description.slice(0, max);
  const c = item.content || item.content?.raw || item.content?.markdown;
  if (!c) return '';
  if (typeof c === 'string') return c.slice(0, max);
  try {
    if (Array.isArray(c)) {
      return c
        .map(x => (typeof x === 'string' ? x : JSON.stringify(x)))
        .join(' ')
        .slice(0, max);
    }
    const text = JSON.stringify(c);
    return text.slice(0, max);
  } catch (e) {
    return '';
  }
}

const BlogCard = ({ blogItems }) => {
  return (
    <article
      className="cursor-pointer group rounded-medium bg-white shadow-nav transition-transform duration-500 overflow-hidden hover:transition-transform hover:duration-500 dark:bg-dark-200"
      key={blogItems.slug}
    >
      <Link href={`/blog/${getSlug(blogItems)}`}>
        <div className="h-full p-4 rounded border border-dashed border-gray-100 dark:border-borderColor-dark">
          <div className="overflow-hidden rounded-md h-[200px] mb-3">
            <Image
              src={getImage(blogItems)}
              alt="service logo"
              className="mb-6 w-full h-full object-cover rounded-md transition-transform duration-500 group-hover:scale-110"
              width={339}
              height={198}
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h3 className="my-4 text-lg md:text-2xl font-semibold leading-[1.33] text-dark group-hover:scale-[1.02] duration-500">
                {getTitle(blogItems).length > 35
                  ? getTitle(blogItems).slice(0, 35) + '...'
                  : getTitle(blogItems)}
              </h3>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-arrow-up-right-icon lucide-arrow-up-right w-5 h-5 group-hover:text-primary duration-500 text-dark"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </div>

            <p className="text-dark text-xs md:text-lg">{getDescriptionSnippet(blogItems, 150)}</p>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default BlogCard;
