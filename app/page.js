import PageLayout from "@/components/page-layout";
import { AboutTeaser, CallToAction, Hero, ServicesIntro } from "@/components/home-sections";

export default function HomePage() {
  return <PageLayout><main id="main-content"><Hero /><ServicesIntro /><AboutTeaser /><CallToAction /></main></PageLayout>;
}
