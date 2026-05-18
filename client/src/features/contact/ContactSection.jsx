
import Container from "../../components/common/Container";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="py-24"
    >

      <Container>

        <div className="bg-black text-white rounded-3xl p-10 md:p-16 text-center">

          <h2 className="text-4xl font-bold">
            Order Now
          </h2>

          <p className="mt-6 text-gray-300">
            Delivery available in Boyra Khulna over ?100 order
          </p>

          <div className="mt-8 space-y-3">

            <p>
              Facebook: Mithu Vaier Shahi Chatpati
            </p>

            <p>
              Phone: 01XXXXXXXXX
            </p>

          </div>

        </div>

      </Container>
    </section>
  );
};

export default ContactSection;

