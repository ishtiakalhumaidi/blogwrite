export type BlogPost = {
  id: string;
  title: string;
  content: string;
  thumbnail: string;
  isFeatured: boolean;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  tags: string[];
  views: number;
  author_id: string;
  createdAt: string; 
  updatedAt: string;
  _count: {
    comments: number;
  };
};
