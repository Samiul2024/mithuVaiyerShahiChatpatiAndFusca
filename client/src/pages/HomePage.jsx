
import HeroSection from "../features/home/HeroSection";
import StatsSection from "../features/home/StatsSection";
import DeliverySection from "../features/home/DeliverySection";
import ProductSection from "../features/products/ProductSection";
import PackageSection from "../features/products/PackageSection";
import ReviewSection from "../features/reviews/ReviewSection";
import VideoSection from "../features/home/VideoSection";
import ContactSection from "../features/contact/ContactSection";
import CtaSection from "../features/home/CtaSection";
import FloatingButtons from "../features/home/FloatingButtons";

import Seo from "../components/common/Seo";

const HomePage = () => {
  return (
    <>

      <Seo
        title="Mithu Vaier Shahi Chatpati & Fuska"
        description="Best fuska and shahi chatpati in Boyra Khulna with premium taste and fast delivery."
      />

      <HeroSection />

      <StatsSection />

      <DeliverySection />

      <ProductSection />

      <PackageSection />

      <ReviewSection />

      <VideoSection />

      <CtaSection />

      <ContactSection />

      <FloatingButtons />

    </>
  );
};

export default HomePage;

