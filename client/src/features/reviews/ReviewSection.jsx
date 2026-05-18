
import Container from "../../components/common/Container";

const ReviewSection = () => {
  return (
    <section
      id="reviews"
      className="py-24 bg-orange-100"
    >

      <Container>

        <div className="text-center mb-14">

          <h2 className="text-4xl font-bold">
            Customer Reviews
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <p className="text-gray-600">
              Best chatpati in Boyra. Taste was amazing.
            </p>

            <h4 className="mt-6 font-bold text-orange-500">
              — Rahim
            </h4>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <p className="text-gray-600">
              Very hygienic and premium quality food.
            </p>

            <h4 className="mt-6 font-bold text-orange-500">
              — Sadia
            </h4>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <p className="text-gray-600">
              Packaging and flavor both were excellent.
            </p>

            <h4 className="mt-6 font-bold text-orange-500">
              — Hasan
            </h4>
          </div>

        </div>

      </Container>
    </section>
  );
};

export default ReviewSection;

