
const Button = ({
  children,
  className = "",
  type = "button",
  onClick,
  href,
  target = "_self",
}) => {

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel="noreferrer"
        className={`
          inline-flex
          items-center
          justify-center
          bg-orange-500
          hover:bg-orange-600
          transition-all
          duration-300
          text-white
          px-6
          py-3
          rounded-xl
          font-semibold
          shadow-md
          hover:scale-105
          active:scale-95
          ${className}
        `}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        bg-orange-500
        hover:bg-orange-600
        transition-all
        duration-300
        text-white
        px-6
        py-3
        rounded-xl
        font-semibold
        shadow-md
        hover:scale-105
        active:scale-95
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;

