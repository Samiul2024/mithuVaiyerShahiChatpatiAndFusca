
import Container from "../../components/common/Container";

const DeliverySection = () => {
  return (
    <section className="py-24 bg-white">

      <Container>

        <div className="max-w-4xl mx-auto bg-orange-500 rounded-[40px] p-10 md:p-16 text-white text-center shadow-2xl">

          <p className="uppercase tracking-widest font-semibold">
            Delivery Information
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-extrabold">
            Delivery Available in Boyra Khulna
          </h2>

          <p className="mt-6 text-lg text-orange-100">
            Minimum order 100/-. Fast delivery with premium packaging
            and authentic taste guaranteed.
          </p>

        </div>

      </Container>
    </section>
  );
};

export default DeliverySection;

