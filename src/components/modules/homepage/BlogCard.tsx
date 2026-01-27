"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { BlogPost } from "@/types/blogpost.type";
import Link from "next/link";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Card className="group relative w-full overflow-hidden rounded-xl transition hover:shadow-lg pt-0">
      {/* Image (flush to top) */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={post.thumbnail || "/placeholder.jpg"}
          alt={post.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Featured badge */}
        {post.isFeatured && (
          <Badge className="absolute left-3 top-3 z-10">Featured</Badge>
        )}
      </div>

      {/* Content */}
      <CardHeader className="pt-3 pb-0 space-y-2">
        <CardTitle className="line-clamp-2 text-lg font-semibold">
          {post.title}
        </CardTitle>

        <CardDescription className="line-clamp-3 text-sm">
          {post.content}
        </CardDescription>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-1">
          {post.tags?.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs capitalize">
              #{tag}
            </Badge>
          ))}
        </div>
      </CardHeader>

      <CardFooter className="pt-0">
        <Link className="w-full" href={`/blogs/${post.id}`}>
          <Button className="w-full" variant="outline">
            Read Blog →
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
