import Descr from "./description";
import Img from "./Img";
import Name from "./name";
import Price from "./Price";

const ProductCards = ({ product }) => {
  return (
    <div className=" bg-gray rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      
      {/* Image */}
      <div className="relative">
        <Img imgUrl={product.imgUrl} />
        <span className="absolute top-3 left-3 bg-black text-white text-xs px-2 py-1 rounded-full">
          NEW
        </span>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <Name name={product.name} />

        <Descr descr={product.description} />

        <div className="flex items-center justify-between">
          <Price price={product.price} />

          <button className="bg-black text-white px-4 py-2 rounded-full text-sm hover:bg-gray-800 transition-colors">
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCards;

