
const Button = ({
  children,
  className = "",
  type = "button",
  onClick,
}) => {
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

