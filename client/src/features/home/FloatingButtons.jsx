
import {
  FaFacebookMessenger,
  FaWhatsapp,
  FaPhoneAlt,
} from "react-icons/fa";

import businessInfo from "../../constants/businessInfo";

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">

      <a
        href={businessInfo.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="bg-green-500 text-white p-4 rounded-full shadow-xl text-2xl"
      >
        <FaWhatsapp />
      </a>

      <a
        href="tel:+8801919684611"
        className="bg-orange-500 text-white p-4 rounded-full shadow-xl text-2xl"
      >
        <FaPhoneAlt />
      </a>

      <a
        href={businessInfo.facebook}
        target="_blank"
        rel="noreferrer"
        className="bg-blue-500 text-white p-4 rounded-full shadow-xl text-2xl"
      >
        <FaFacebookMessenger />
      </a>

    </div>
  );
};

export default FloatingButtons;

