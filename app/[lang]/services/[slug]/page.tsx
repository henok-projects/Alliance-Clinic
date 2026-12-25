import { page } from "@/foundation/interior";
import { categories } from "@/foundation/catalog";
export const dynamicParams = false;
export function generateStaticParams() {
  return categories.map((slug) => ({ slug }));
}
export default page("services");
