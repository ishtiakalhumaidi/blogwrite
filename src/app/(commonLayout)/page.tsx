import { BlogCard } from "@/components/modules/homepage/BlogCard";
import { blogService } from "@/services/blog.service";

import type { BlogPost } from "@/types/blogpost.type";

export default async function Home() {
  // const { data, error } = await userService.getSession();
  // console.log(data);
  const { data } = await blogService.getBlogPosts(
    {
      isFeatured: false,
      search: "",
    },
    {
      revalidate: 60,
    },
  );

  return (
    <div className="grid px-2 max-w-[1680] mx-auto grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {data?.data?.posts?.map((post: BlogPost) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}
