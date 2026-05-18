
import Container from "../../components/common/Container";

const PackageSection = () => {
  return (
    <section className="py-24 bg-orange-50">

      <Container>

        <div className="text-center mb-16">

          <h2 className="text-4xl font-bold text-gray-900">
            Special Packages
          </h2>

          <p className="mt-4 text-gray-600">
            Perfect for friends and family
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-3xl p-10 shadow-xl border border-orange-100">

            <h3 className="text-3xl font-bold text-orange-500">
              Solo Pack
            </h3>

            <p className="mt-6 text-5xl font-extrabold">
              ?100
            </p>

            <ul className="mt-8 space-y-4 text-gray-600">

              <li>? Special Fuska</li>
              <li>? Fresh Ingredients</li>
              <li>? Premium Taste</li>

            </ul>

          </div>

          <div className="bg-black text-white rounded-3xl p-10 shadow-2xl scale-105">

            <h3 className="text-3xl font-bold text-orange-500">
              Family Pack
            </h3>

            <p className="mt-6 text-5xl font-extrabold">
              ?350
            </p>

            <ul className="mt-8 space-y-4 text-gray-300">

              <li>? Chatpati + Fuska</li>
              <li>? Family Combo</li>
              <li>? Premium Packaging</li>

            </ul>

          </div>

          <div className="bg-white rounded-3xl p-10 shadow-xl border border-orange-100">

            <h3 className="text-3xl font-bold text-orange-500">
              Party Pack
            </h3>

            <p className="mt-6 text-5xl font-extrabold">
              ?700
            </p>

            <ul className="mt-8 space-y-4 text-gray-600">

              <li>? Large Quantity</li>
              <li>? Event Friendly</li>
              <li>? Fast Delivery</li>

            </ul>

          </div>

        </div>

      </Container>
    </section>
  );
};

export default PackageSection;

