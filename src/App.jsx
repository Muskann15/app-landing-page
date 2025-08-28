import Banner from "./components/Banner";
import ChooseFino from "./components/ChooseFino";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";
import FullyCustomizable from "./components/FullyCustomizable";
import Header from "./components/Header";
import Hero from "./components/Hero";
import OurUsers from "./components/OurUsers";
import FinoPremium from "./components/FinoPremium";

function App() {
  return (
    <div className="capitalize">
      <Header />
      <Hero />
      <FinoPremium />
      <ChooseFino />
      <FullyCustomizable />
      <OurUsers />
      <FAQSection />
      <Banner />
      <Footer />
    </div>
  );
}

export default App;
