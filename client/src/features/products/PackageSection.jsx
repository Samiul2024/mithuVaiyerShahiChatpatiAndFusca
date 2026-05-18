
import Container from "../../components/common/Container";
import SectionTitle from "../../components/common/SectionTitle";

import packages from "../../constants/packages";

const PackageSection = () => {
  return (
    <section className="py-24 bg-orange-50">

      <Container>

        <SectionTitle
          title="Special Packages"
          subtitle="Perfect for friends and family"
        />

        <div className="grid md:grid-cols-3 gap-8">

          {
            packages.map((pack) => (
              <div
                key={pack.id}
                className="bg-white rounded-3xl p-10 shadow-xl border border-orange-100"
              >

                <h3 className="text-3xl font-bold text-orange-500">
                  {pack.title}
                </h3>

                <p className="mt-6 text-5xl font-extrabold">
                  {pack.price}
                </p>

                <ul className="mt-8 space-y-4 text-gray-600">

                  {
                    pack.features.map((feature) => (
                      <li key={feature}>
                        ? {feature}
                      </li>
                    ))
                  }

                </ul>

              </div>
            ))
          }

        </div>

      </Container>
    </section>
  );
};

export default PackageSection;

