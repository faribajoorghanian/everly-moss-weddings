import { useEffect } from "react";
import { ContentProvider } from "./content/ContentProvider";
import { usePath } from "./router/usePath";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Services from "./components/Services";
import FeaturedWeddings from "./components/FeaturedWeddings";
import Approach from "./components/Approach";
import About from "./components/About";
import Journal from "./components/Journal";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import AdminApp from "./admin/AdminApp";

function Site() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Intro />
        <Services />
        <FeaturedWeddings />
        <Approach />
        <About />
        <Journal />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const [path] = usePath();
  const isAdmin = path === "/admin" || path.startsWith("/admin/");

  useEffect(() => {
    if (!isAdmin) {
      document.title =
        "Everly & Moss Weddings — Boutique Wedding Planning & Event Design";
    }
  }, [isAdmin]);

  return (
    <ContentProvider>
      {isAdmin ? <AdminApp /> : <Site />}
    </ContentProvider>
  );
}
