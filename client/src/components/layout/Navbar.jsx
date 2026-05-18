
import { Link } from "react-router-dom";
import Container from "../common/Container";
import Button from "../ui/Button";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-orange-100">

      <Container className="flex items-center justify-between py-4">

        <Link to="/">
          <h1 className="text-2xl font-extrabold text-orange-600">
            Mithu Vaier
          </h1>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-700">

          <a href="#products" className="hover:text-orange-500 transition">
            Products
          </a>

          <a href="#reviews" className="hover:text-orange-500 transition">
            Reviews
          </a>

          <a href="#contact" className="hover:text-orange-500 transition">
            Contact
          </a>

        </nav>

        <Button className="hidden md:block">
          Order Now
        </Button>

      </Container>

    </header>
  );
};

export default Navbar;

