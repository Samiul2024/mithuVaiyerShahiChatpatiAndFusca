
import { motion } from "framer-motion";
import Container from "../../components/common/Container";
import Button from "../../components/ui/Button";

const HeroSection = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-orange-100 to-orange-50">

      <Container>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >

            <p className="text-orange-600 font-semibold mb-4">
              Khulna Boyra Special
            </p>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-gray-900">
              Shahi
              <span className="text-orange-500 block">
                Chatpati
              </span>
              & Fuska
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Premium street food experience with authentic taste,
              hygienic preparation and unforgettable flavor.
            </p>

            <div className="mt-8 flex gap-4">
              <Button>
                Order Now
              </Button>

              <Button className="bg-black hover:bg-gray-800">
                View Menu
              </Button>
            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >

            <img
              src="https://images.unsplash.com/photo-1604908176997-4310b7c6f0c5?q=80&w=1200&auto=format&fit=crop"
              alt="Chatpati"
              className="rounded-3xl shadow-2xl h-[500px] object-cover"
            />

          </motion.div>

        </div>

      </Container>
    </section>
  );
};

export default HeroSection;

