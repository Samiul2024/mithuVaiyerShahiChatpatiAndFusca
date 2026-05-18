import { Link } from "react-router-dom";
import Container from "../common/Container";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 mt-20">
      <Container className="text-center">
        
        <h2 className="text-3xl font-bold text-orange-500">
          Mithu Vaier Shahi Chatpati & Fuska
        </h2>

        <p className="mt-4 text-gray-400">
          Authentic Taste • Hygienic Food • Khulna Boyra
        </p>

        <p className="mt-6 text-sm text-gray-500">
          © 2026 All Rights Reserved
        </p>

        {/* Developer Info */}
        <div className="flex items-center justify-center gap-4 mt-6 flex-wrap">
          
          <span>
            Crafted by{" "}
            <a
              href="https://mdsamiullahossen.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="
                text-white
                hover:text-yellow-300
                transition-all
                duration-300
              "
            >
              MD. Samiulla Hossen
            </a>
          </span>

          <a
            href="https://wa.me/8801766768546"
            target="_blank"
            rel="noreferrer"
            className="
              hover:text-green-500
              transition-all
              duration-300
            "
          >
            WhatsApp
          </a>

        </div>
      </Container>
    </footer>
  );
};

export default Footer;