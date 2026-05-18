
import { FaFacebookMessenger, FaWhatsapp } from "react-icons/fa";

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">

      <a
        href="/"
        className="bg-green-500 text-white p-4 rounded-full shadow-xl text-2xl"
      >
        <FaWhatsapp />
      </a>

      <a
        href="/"
        className="bg-blue-500 text-white p-4 rounded-full shadow-xl text-2xl"
      >
        <FaFacebookMessenger />
      </a>

    </div>
  );
};

export default FloatingButtons;

