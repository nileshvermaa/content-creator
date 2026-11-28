import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import About from "@/components/About";
import Services from "@/components/Services";
import Resume from "@/components/Resume";
import Brands from "@/components/Brands";
import Watch from "@/components/Watch";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <Hero />
      <main>
        <Highlights />
        <About />
        <Services />
        <Resume />
        <Brands />
        <Watch />
      </main>
      <Contact />
    </>
  );
}
