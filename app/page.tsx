import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Manifesto from "@/components/Manifesto";
import Ingredients from "@/components/Ingredients";
import Ritual from "@/components/Ritual";
import Results from "@/components/Results";
import Testimonials from "@/components/Testimonials";
import Shop from "@/components/Shop";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Preloader />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Ingredients />
        <Ritual />
        <Results />
        <Testimonials />
        <Shop />
      </main>
      <Footer />
      <div className="grain" aria-hidden />
    </SmoothScroll>
  );
}
