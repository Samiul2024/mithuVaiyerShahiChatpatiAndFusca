
import {
  FaFacebook,
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
} from "react-icons/fa";

import Container from "../../components/common/Container";

import businessInfo from "../../constants/businessInfo";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="py-24"
    >

      <Container>

        <div className="bg-black text-white rounded-3xl p-10 md:p-16">

          <h2 className="text-4xl font-bold text-center">
            Contact & Order
          </h2>

          <div className="mt-12 grid md:grid-cols-2 gap-10">

            <div className="space-y-6">

              <div className="flex gap-4 items-center">
                <FaMapMarkerAlt className="text-orange-500 text-2xl" />

                <p>
                  {businessInfo.address}
                </p>
              </div>

              <div className="flex gap-4 items-center">
                <FaPhoneAlt className="text-orange-500 text-2xl" />

                <a href="tel:+8801919684611">
                  +8801919684611
                </a>
              </div>

              <div className="flex gap-4 items-center">
                <FaWhatsapp className="text-orange-500 text-2xl" />

                <a
                  href={businessInfo.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp Order
                </a>
              </div>

              <div className="flex gap-4 items-center">
                <FaFacebook className="text-orange-500 text-2xl" />

                <a
                  href={businessInfo.facebook}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit Facebook Page
                </a>
              </div>

            </div>

            <div className="bg-orange-500 rounded-3xl p-8 flex items-center justify-center text-center">

              <div>

                <h3 className="text-3xl font-bold">
                  Home Delivery
                </h3>

                <p className="mt-4 text-orange-100 text-lg">
                  Minimum order 100/-
                </p>

              </div>

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
};

export default ContactSection;

