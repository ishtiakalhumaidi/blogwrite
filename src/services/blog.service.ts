import { env } from "@/env";
const API_URL = env.API_URL;

export const blogService = {
  getBlogPosts: async function () {
    try {
      const res = await fetch(`${API_URL}/posts`);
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
};
