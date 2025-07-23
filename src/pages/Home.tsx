import SimpleNavbar from "@/components/SimpleNavbar";
import SimpleHero from "@/components/SimpleHero";
import About from "@/components/About";
import RanchInfo from "@/components/RanchInfo";
import FAQ from "@/components/FAQ";
import Document from "@/components/Document";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <div className="bg-[#F5F5DC] min-h-screen">
      <SimpleNavbar />
      <main className="pt-0">
        <SimpleHero />
        <About />
        <RanchInfo />
        <FAQ />
        <Document />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
