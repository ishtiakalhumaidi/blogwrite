import { error } from "console";
import { config } from "./../proxy";
import { env } from "@/env";

const API_URL = env.API_URL;

interface ServiceOption {
  cache?: RequestCache;
  revalidate?: number;
}
interface GetBlogParams {
  isFeatured?: boolean;
  search?: string;
}

export const blogService = {
  getBlogPosts: async function (
    params?: GetBlogParams,
    options?: ServiceOption,
  ) {
    try {
      const url = new URL(`${API_URL}/posts`);
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== "") {
            url.searchParams.append(key, String(value));
          }
        });
      }

      const config: RequestInit = {};

      if (options?.cache) {
        config.cache = options.cache;
      }
      if (options?.revalidate) {
        config.next = { revalidate: options.revalidate };
      }
      const res = await fetch(url.toString(), config);
      const data = await res.json();

      if (data.success) {
        return { data, error: null };
      }

      return {
        data: null,
        error: {
          message: "Something Went Wrong",
        },
      };
    } catch (error) {
      return {
        data: null,
        error: {
          message: "Something Went Wrong",
        },
      };
    }
  },

  getBlogById: async function (id: string) {
    try {
      const res = await fetch(`${API_URL}/posts/${id}`);
      const data = await res.json();
      return { data, error: null };
    } catch (error) {
      return {
        data: null,
        error: {
          message: "Something Went Wrong",
        },
      };
    }
  },
};
