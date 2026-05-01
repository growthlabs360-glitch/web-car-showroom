import { Navbar } from "@/components/sections/Navbar";
import { HeroIntro } from "@/components/sections/HeroIntro";
import { Showroom3D } from "@/components/sections/Showroom3D";
import { Configurator } from "@/components/sections/Configurator";
import { SocialProof } from "@/components/sections/SocialProof";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { VIPExperience } from "@/components/sections/VIPExperience";
import { SuccessStories } from "@/components/sections/SuccessStories";
import { CTASection } from "@/components/sections/CTASection";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main style={{ background: "#080808" }}>
      <Navbar />
      <HeroIntro />
      <Showroom3D />
      <Configurator />
      <SocialProof />
      <Problem />
      <Solution />
      <VIPExperience />
      <SuccessStories />
      <CTASection />
      <FAQ />
      <Footer />
    </main>
  );
}
