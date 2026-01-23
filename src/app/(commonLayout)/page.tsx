import { blogService } from "@/services/blog.service";
import { userService } from "@/services/user.service";

export default async function Home() {
  // const { data, error } = await userService.getSession();
  // console.log(data);
  const { data } = await blogService.getBlogPosts();
  console.log(data);

  return <div>Home</div>;
}
