import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Menu from "@/components/Menu";
import PreOrderForm from "@/components/PreOrderForm";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { ToastProvider } from "@/components/ToastProvider";

export default function Home() {
  return (
    <ToastProvider>
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Menu />
      <PreOrderForm />
      <Gallery />
      <Contact />
      <Footer />
      <ScrollReveal />
    </ToastProvider>
  );
}
