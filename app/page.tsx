import { About } from "@/components/petshop/about";
import { Contact } from "@/components/petshop/contact";
import { Footer } from "@/components/petshop/footer";
import { Header } from "@/components/petshop/header";
import { Hero } from "@/components/petshop/hero";
import { Services } from "@/components/petshop/services";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
