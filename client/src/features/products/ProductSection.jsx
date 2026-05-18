
import Container from "../../components/common/Container";
import ProductCard from "./ProductCard";

const ProductSection = () => {
  return (
    <section
      id="products"
      className="py-24"
    >

      <Container>

        <div className="text-center mb-14">

          <h2 className="text-4xl font-bold text-gray-900">
            Our Special Items
          </h2>

          <p className="mt-4 text-gray-600">
            Most loved street foods in Khulna
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <ProductCard
            title="Shahi Chatpati"
            price="?120"
            image="https://images.unsplash.com/photo-1625943555419-56a2cb596640?q=80&w=1200&auto=format&fit=crop"
          />

          <ProductCard
            title="Special Fuska"
            price="?100"
            image="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=1200&auto=format&fit=crop"
          />

          <ProductCard
            title="Family Package"
            price="?350"
            image="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop"
          />

        </div>

      </Container>
    </section>
  );
};

export default ProductSection;

