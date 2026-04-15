import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import FoodViewSection from "@/components/FoodViewSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import Navigation from "@/components/Navigation";
import RestaurantViewSection from "@/components/RestaurantViewSection";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <MenuSection />
        <RestaurantViewSection />
        <FoodViewSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
