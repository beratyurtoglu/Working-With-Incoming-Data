import "./Product.css";
import PropType from "prop-types";

const Product = ({ product: { name, price, discount, img } }) => {
  return (
    <div className="product">
      <img src={`/img/${img}`} alt="" />
      <h3 className="name">{name}</h3>
      <span className="price">{price}</span>
      {discount && <span className="discount"> On Sale</span>}
    </div>
  );
};

export default Product;

Product.propTypes = {
  product: PropType.object,
};
