import Image from "next/image";
import { blogService } from "@/services/blog.service";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { CalendarDays, Eye, MessageCircle, Star } from "lucide-react";
import { formatDate } from "@/utils/formateDate";
import type { BlogPost } from "@/types/blogpost.type";

export async function generateStaticParams() {
  const { data } = await blogService.getBlogPosts();

  const posts = data?.posts ?? [];
  console.log(posts);

  return posts.slice(0, 3).map((blog: BlogPost) => ({
    id: blog.id,
  }));
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { data } = await blogService.getBlogById(id);

  const blog = data.data;

  return (
    <div className="min-h-screen w-full bg-background py-10 md:py-16">
      <article className="container max-w-4xl mx-auto px-4 sm:px-6">
        {/* --- HEADER SECTION --- */}
        <div className="space-y-6 text-center mb-10">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {/* Status Badge (Only show if needed) */}
            <Badge
              variant={
                blog.status === "PUBLISHED" ? "secondary" : "destructive"
              }
            >
              {blog.status}
            </Badge>
            {blog.isFeatured && (
              <Badge
                variant="default"
                className="bg-yellow-500 hover:bg-yellow-600 text-white gap-1"
              >
                <Star className="h-3 w-3 fill-current" /> Featured
              </Badge>
            )}
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground text-pretty">
            {blog.title}
          </h1>

          {/* Meta Data */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <span>{formatDate(blog.createdAt)}</span>
            </div>
            <Separator orientation="vertical" className="h-4 hidden sm:block" />
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              <span>{blog.views} views</span>
            </div>
            <Separator orientation="vertical" className="h-4 hidden sm:block" />
            <div className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              <span>{blog._count?.comments || 0} comments</span>
            </div>
          </div>
        </div>

        {/* --- HERO IMAGE --- */}
        <div className="w-full mb-12 overflow-hidden rounded-xl border bg-muted shadow-sm">
          <AspectRatio ratio={16 / 9}>
            <img
              src={blog.thumbnail}
              alt={blog.title}
              className="object-cover transition-transform duration-500 hover:scale-105"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1000px"
            />
          </AspectRatio>
        </div>

        {/* --- CONTENT BODY --- */}
        <div className="mx-auto max-w-3xl">
          {/* Note: If your content contains HTML, use dangerouslySetInnerHTML. 
            If it's Markdown, use a library like 'react-markdown'.
            Here we stick to the existing whitespace-pre-line but formatted better.
          */}
          <div className="prose prose-slate dark:prose-invert md:prose-lg max-w-none leading-relaxed text-foreground/90 whitespace-pre-line">
            {blog.content}
          </div>

          <Separator className="my-10" />

          {/* --- FOOTER / TAGS --- */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {blog.tags?.map((tag: string) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="px-3 py-1 text-sm cursor-pointer hover:bg-secondary transition-colors"
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Optional: Add Share buttons or Author info here */}
          </div>
        </div>
      </article>
    </div>
  );
}
