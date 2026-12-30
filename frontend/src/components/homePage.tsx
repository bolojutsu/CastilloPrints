import {
    Collections, 
    FeaturedPrints,
    ProcessSection,
    StudioSection,
    Testimonials,
    CtaBand } from "./homeSections";
  import Hero from "./hero";
  
  export default function HomePage() {
    return (
      <>
        <Hero />
        <Collections />
        <FeaturedPrints />
        <ProcessSection />
        <StudioSection />
        <Testimonials />
        <CtaBand />
      </>
    );
  }