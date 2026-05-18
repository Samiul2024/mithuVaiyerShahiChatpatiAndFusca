
import Container from "../../components/common/Container";

const StatsSection = () => {
  return (
    <section className="py-10 bg-black text-white">

      <Container>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div>
            <h2 className="text-4xl font-extrabold text-orange-500">
              100+
            </h2>

            <p className="mt-2 text-gray-300">
              Happy Customers
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-extrabold text-orange-500">
              5*
            </h2>

            <p className="mt-2 text-gray-300">
              Customer Rating
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-extrabold text-orange-500">
              Fresh
            </h2>

            <p className="mt-2 text-gray-300">
              Ingredients Daily
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-extrabold text-orange-500">
              Boyra
            </h2>

            <p className="mt-2 text-gray-300">
              Delivery Area
            </p>
          </div>

        </div>

      </Container>
    </section>
  );
};

export default StatsSection;

