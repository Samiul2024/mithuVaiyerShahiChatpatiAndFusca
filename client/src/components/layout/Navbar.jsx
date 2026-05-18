
import { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";

import Container from "../common/Container";
import Button from "../ui/Button";
import MobileMenu from "./MobileMenu";

import navigation from "../../data/navigation";

const Navbar = () => {

  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-orange-100">

      <Container className="flex items-center justify-between py-4">

        <Link to="/">
          <h1 className="text-2xl font-extrabold text-orange-600">
            Mithu Vaier
          </h1>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-700">

          {
            navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="hover:text-orange-500 transition"
              >
                {item.name}
              </a>
            ))
          }

        </nav>

        <Button
          href="tel:+8801919684611"
          className=" md:block">
          Order Now
        </Button>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl text-orange-500"
        >
          {
            open
              ? <HiX />
              : <HiMenuAlt3 />
          }
        </button>

      </Container>

      <MobileMenu open={open} />

    </header>
  );
};

export default Navbar;

