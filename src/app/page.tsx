import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import AboutIntro from "@/components/about-intro";
import PlatformsPreview from "@/components/platforms-preview";
import AcademyPillars from "@/components/academy-pillars";
import HowItWorks from "@/components/how-it-works";
import IncomeCalculator from "@/components/income-calculator";
import MembershipTiers from "@/components/membership-tiers";
import ForWhom from "@/components/for-whom";
import WhyRichoff from "@/components/why-richoff";
import ContactForm from "@/components/contact-form";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutIntro />
        <PlatformsPreview />
        <AcademyPillars />
        <HowItWorks />
        <IncomeCalculator />
        <MembershipTiers />
        <ForWhom />
        <WhyRichoff />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
