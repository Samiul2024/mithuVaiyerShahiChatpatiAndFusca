
import navigation from "../../data/navigation";

const MobileMenu = ({ open }) => {
  return (
    <div
      className={`
        md:hidden
        overflow-hidden
        transition-all
        duration-300
        bg-white
        border-t
        border-orange-100

        ${open ? "max-h-96 py-6" : "max-h-0"}
      `}
    >

      <nav className="flex flex-col items-center gap-6">

        {
          navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="font-medium text-gray-700"
            >
              {item.name}
            </a>
          ))
        }

      </nav>

    </div>
  );
};

export default MobileMenu;

