import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WorkIndex from "@/components/WorkIndex";
import Story from "@/components/Story";
import Hobbies from "@/components/Hobbies";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getOpenToLabel } from "@/lib/season";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WorkIndex />
        <Story initialLabel={getOpenToLabel()} />
        <Hobbies />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
