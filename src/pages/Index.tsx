import Hero from "@/components/Hero";
import CourseDetails from "@/components/CourseDetails";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Bonus from "@/components/Bonus";
import Footer from "@/components/Footer";
import StickyButton from "@/components/StickyButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <CourseDetails />
      <Testimonials />
      <Pricing />
      <Bonus />
      <Footer />
      <StickyButton />
    </div>
  );
};

export default Index;
