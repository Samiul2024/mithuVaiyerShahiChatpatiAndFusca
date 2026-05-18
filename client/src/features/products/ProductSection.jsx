
import Container from "../../components/common/Container";
import SectionTitle from "../../components/common/SectionTitle";

import ProductCard from "./ProductCard";

import products from "../../constants/products";

const ProductSection = () => {
  return (
    <section
      id="products"
      className="py-24"
    >

      <Container>

        <SectionTitle
          title="Our Special Items"
          subtitle="Most loved street foods in Khulna"
        />

        <div className="grid md:grid-cols-3 gap-8">

          {
            products.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                price={product.price}
                image={product.image}
              />
            ))
          }

        </div>

      </Container>
    </section>
  );
};

export default ProductSection;

