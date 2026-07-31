import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { SportsSection } from '@/components/sections/SportsSection';
import { ValuesSection } from '@/components/sections/ValuesSection';
import { QuoteSection } from '@/components/sections/QuoteSection';
import { GallerySection } from '@/components/sections/GallerySection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SportsSection />
      <ValuesSection />
      <QuoteSection />
      <GallerySection />
    </>
  );
}
