
import Container from "../components/common/Container";
import Button from "../components/ui/Button";

const HomePage = () => {
  return (
    <section className="py-20">
      <Container className="text-center">

        <h1 className="text-4xl md:text-6xl font-extrabold text-orange-600 leading-tight">
          Mithu Vaier
          <span className="block text-gray-900">
            Shahi Chatpati & Fuska
          </span>
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Khulnar authentic street food experience with premium taste,
          hygienic preparation, and unforgettable flavor.
        </p>

        <div className="mt-8 flex justify-center">
          <Button>
            Order Now
          </Button>
        </div>

      </Container>
    </section>
  );
};

export default HomePage;

