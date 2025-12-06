import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Carreras from "@/components/Carreras";
import Beneficios from "@/components/Beneficios";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Carreras />
        <Beneficios />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
