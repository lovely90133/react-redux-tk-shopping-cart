import { useDispatch, useSelector } from "react-redux";
import { cartActions } from "../store/slices/cartSlice";

const Card = ({ id, name, price, imageUrl }) => {
  const dispatch = useDispatch();
  const { cartProducts } = useSelector((state) => state.cart);
  const isInCart = cartProducts[id] !== undefined;
  const quantity = cartProducts[id] || 0;
  
  const handleAddToCart = (id) => {
    dispatch(cartActions.addToCart(id));
  };
  const handleRemoveFromCart = (id) => {
    dispatch(cartActions.removeFromCart(id));
  };
  return (
    <div className="wrapper col-md-4" key={id}>
      <div className="card">
        <div
          className="image-wrapper"
          style={{ backgroundImage: `url(${imageUrl})` }}
        ></div>
        <div className="card-body text-center">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">${price}</p>
          {!isInCart && (
            <button
              className="btn btn-primary"
              onClick={() => handleAddToCart(id)}
            >
              Add to cart
            </button>
          )}
          {isInCart && (
            <div className="cart-actions">
              <button
                className="btn btn-secondary quantity-btn-small"
                onClick={() => handleRemoveFromCart(id)}
              >
                -
              </button>
              <span className="cart-quantity">In cart: {quantity}</span>
              <button
                className="btn btn-secondary quantity-btn-small"
                onClick={() => handleAddToCart(id)}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Card;
