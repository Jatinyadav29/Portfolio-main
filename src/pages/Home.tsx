import Experience from "../components/Experience";
import GitHubActivity from "../components/GitHubActivity";
import Hero from "../components/Hero";
import Learning from "../components/Learning";
import Projects from "../components/Projects";
import QuoteCard from "../components/QuoteCard";
import TechStack from "../components/TechStack";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <TechStack />
      <Projects />
      <Experience />
      <GitHubActivity />
      <Learning />
      <QuoteCard />
    </main>
  );
}
