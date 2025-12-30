import {
  Hero,
  ProblemStats,
  ValueProposition,
  StrategicPillars,
  ProjectStats,
  OurDifference,
  Testimonials,
  Partners,
  ContactCTA,
  Footer,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Partners />
      <ProblemStats />
      <ValueProposition />
      <StrategicPillars />
      <ProjectStats />
      <OurDifference />
      <Testimonials />
      <ContactCTA />
      <Footer />
    </>
  );
}
