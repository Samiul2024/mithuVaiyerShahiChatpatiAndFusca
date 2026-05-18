
import Container from "../../components/common/Container";
import Button from "../../components/ui/Button";

const CtaSection = () => {
  return (
    <section className="py-24">

      <Container>

        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-[40px] p-12 md:p-20 text-center text-white shadow-2xl">

          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Ready To Taste
            <span className="block">
              Premium Fuska?
            </span>
          </h2>

          <p className="mt-6 text-lg text-orange-100 max-w-2xl mx-auto">
            Order today and experience the authentic taste of
            Mithu Vaier Shahi Chatpati & Fuska.
          </p>

          <div className="mt-10">
            <Button className="bg-black hover:bg-gray-900">
              Order On Facebook
            </Button>
          </div>

        </div>

      </Container>
    </section>
  );
};

export default CtaSection;

