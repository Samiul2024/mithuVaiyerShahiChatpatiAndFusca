
import { FaStar } from "react-icons/fa";

import Container from "../../components/common/Container";
import SectionTitle from "../../components/common/SectionTitle";

const reviews = [
  {
    name: "Rahim",
    review: "Best chatpati in Boyra. Taste was amazing.",
  },

  {
    name: "Sadia",
    review: "Very hygienic and premium quality food.",
  },

  {
    name: "Hasan",
    review: "Packaging and flavor both were excellent.",
  },
];

const ReviewSection = () => {
  return (
    <section
      id="reviews"
      className="py-24 bg-orange-100"
    >

      <Container>

        <SectionTitle
          title="Customer Reviews"
          subtitle="What our customers say about us"
        />

        <div className="grid md:grid-cols-3 gap-8">

          {
            reviews.map((item) => (
              <div
                key={item.name}
                className="bg-white p-8 rounded-3xl shadow-lg"
              >

                <div className="flex gap-1 text-orange-500">

                  {
                    [...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))
                  }

                </div>

                <p className="mt-6 text-gray-600">
                  {item.review}
                </p>

                <h4 className="mt-6 font-bold text-orange-500">
                  {item.name}
                </h4>

              </div>
            ))
          }

        </div>

      </Container>
    </section>
  );
};

export default ReviewSection;

