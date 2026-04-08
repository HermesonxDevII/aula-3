import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header"
import Service from "@/components/Service";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <About />
        <Service />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
