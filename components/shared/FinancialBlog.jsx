import BlogCard from '@/components/shared/BlogCard';

const FinancialBlog = async () => {
  let blogs = [];
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_BLOGS_API_URL, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      blogs = data?.data || data || [];
      if (!Array.isArray(blogs) && blogs) blogs = [blogs];
    }
  } catch (e) {
    blogs = [];
  }

  const display = blogs.slice(0, 3);

  return (
    blogs && blogs.length > 0 &&
    <section className="relative bg-gray py-20 my-10">
      <div className="absolute left-0 right-0 top-1/2 h-full w-full -translate-y-1/2 bg-[url('/images/service-bg-chari.png')] bg-[length:600px_1800px] bg-center bg-no-repeat opacity-70 md:hidden"></div>
      <div className="xl:w-[80%] w-[90%] mx-auto relative">
        <div className="mx-auto mb-10 md:mb-16 max-w-[650px] text-center">
          <h2 className="text-dark text-2xl md:text-5xl">Recent blogs</h2>
        </div>
        <div className="relative z-10">
          <div className="absolute left-1/2 top-1/2 -z-10 flex -translate-x-1/2 -translate-y-1/2 max-lg:flex-col">
            <div className="h-[350px] w-[350px] rounded-full bg-primary-200/20 blur-[80px] lg:h-[442px] lg:w-[442px] lg:blur-[145px] "></div>
            <div className="h-[350px] w-[350px] rounded-full bg-primary-200/25 blur-[80px] lg:-ml-[170px] lg:h-[442px] lg:w-[442px] lg:blur-[145px]"></div>
            <div className="h-[350px] w-[350px] rounded-full bg-primary-200/20 blur-[80px] lg:-ml-[170px] lg:h-[442px] lg:w-[442px] lg:blur-[145px]"></div>
          </div>
          <div className="grid 2xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
            {display.map((blogItems, idx) => (
              <BlogCard blogItems={blogItems} key={blogItems.slug || blogItems.id || idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinancialBlog;
