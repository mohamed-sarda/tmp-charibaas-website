'use client';
import RecentNews from '@/components/blogs/RecentNews';
import { useEffect, useState } from 'react';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const fetchBlogs = async () => {
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_BLOGS_API_URL, { cache: 'no-store' });
      const data = await res.json();
      setBlogs(data);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    }
  };
  useEffect(() => {
    fetchBlogs();
  }, []);
  return blogs.length === 0 ? (
    <div className="h-[75vh] flex items-center justify-center">
      <p className="text-gray-500 text-lg">No blogs available</p>
    </div>
  ) : (
    <RecentNews blogItemData={blogs} />
  );
};

export default Blog;
