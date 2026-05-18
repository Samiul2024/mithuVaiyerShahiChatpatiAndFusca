
const ProductCard = ({ title, price, image }) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">

      <img
        src={image}
        alt={title}
        className="h-64 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-bold text-gray-900">
          {title}
        </h3>

        <p className="mt-3 text-orange-500 text-xl font-semibold">
          {price}
        </p>

      </div>

    </div>
  );
};

export default ProductCard;

