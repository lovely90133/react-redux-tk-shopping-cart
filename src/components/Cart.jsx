import { useDispatch, useSelector } from "react-redux";
import productList from "../data/productList.json";
import "../styles/cart.scss";
import { cartActions } from "../store/slices/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const { cartProducts, savedForLater } = useSelector(
    (state) => state.cart
  );

  const cartProductIds = Object.keys(cartProducts);
  const savedForLaterIds = Object.keys(savedForLater);

  const cartProductItems = productList.products
    .filter((product) => cartProductIds.includes(String(product.id)))
    .map((product) => ({
      ...product,
      quantity: cartProducts[product.id],
    }));

  const savedForLaterItems = productList.products
    .filter((product) => savedForLaterIds.includes(String(product.id)))
    .map((product) => ({
      ...product,
      quantity: savedForLater[product.id],
    }));

  const totalPrice = cartProductItems.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  const totalCartItems = cartProductItems.reduce(
    (total, product) => total + product.quantity,
    0
  );

  const handleRemoveFromCart = (id) => {
    dispatch(cartActions.removeFromCart(id));
  };

  const handleSaveForLater = (id) => {
    dispatch(cartActions.saveForLater(id));
  };

  const handleMoveToCart = (id) => {
    dispatch(cartActions.moveToCart(id));
  };

  const handleRemoveFromSaved = (id) => {
    dispatch(cartActions.removeFromSaved(id));
  };

  const handleCheckout = () => {
    dispatch(cartActions.clearAllItems());
  };

  const handleIncreaseQuantity = (id) => {
    dispatch(cartActions.addToCart(id));
  };

  const handleDecreaseQuantity = (id) => {
    dispatch(cartActions.decreaseQuantity(id));
  };

  const hasItems = cartProductItems.length > 0 || savedForLaterItems.length > 0;

  return (
    <div className="cart">
      {hasItems ? (
        <>
          {cartProductItems.length > 0 && (
            <div className="cart-product">
              <h3 className="header">
                Items in cart ({totalCartItems} {totalCartItems === 1 ? 'item' : 'items'})
              </h3>
              {cartProductItems.map((product) => (
                <div key={product.id} className="row">
                  <img
                    className="item-image"
                    src={product.imageUrl}
                    alt="product"
                  />

                  <div className="item-info">
                    <h4>{product.name}</h4>
                    <p className="text-truncate">{product.detail}</p>
                    <p className="item-price">
                      ${product.price} 
                      {product.quantity > 1 && (
                        <span className="price-total">
                          {' '}× {product.quantity} = ${(product.price * product.quantity).toFixed(2)}
                        </span>
                      )}
                    </p>
                    <div className="quantity-control">
                      <button
                        className="btn btn-outline-secondary quantity-btn"
                        onClick={() => handleDecreaseQuantity(product.id)}
                      >
                        -
                      </button>
                      <span className="quantity-display">{product.quantity}</span>
                      <button
                        className="btn btn-outline-secondary quantity-btn"
                        onClick={() => handleIncreaseQuantity(product.id)}
                      >
                        +
                      </button>
                    </div>
                    <div className="action-buttons">
                      <button
                        className="btn btn-primary"
                        onClick={() => handleRemoveFromCart(product.id)}
                      >
                        <i className="bi bi-trash-fill" /> Remove
                      </button>
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleSaveForLater(product.id)}
                      >
                        <i className="bi bi-bookmark-fill" /> Save for Later
                        {product.quantity > 1 && ` (${product.quantity} items)`}
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {totalPrice > 0 && (
                <div className="total-section">
                  <p className="total-price">Total: ${totalPrice.toFixed(2)}</p>
                </div>
              )}

              <footer className="text-center">
                <button
                  className="btn btn-primary"
                  onClick={handleCheckout}
                >
                  CHECKOUT
                </button>
              </footer>
            </div>
          )}

          {savedForLaterItems.length > 0 && (
            <div className="saved-for-later">
              <h3 className="header">
                Saved for Later ({savedForLaterItems.length} {savedForLaterItems.length === 1 ? 'product' : 'products'})
              </h3>
              {savedForLaterItems.map((product) => (
                <div key={product.id} className="row saved-row">
                  <img
                    className="item-image"
                    src={product.imageUrl}
                    alt="product"
                  />

                  <div className="item-info">
                    <h4>{product.name}</h4>
                    <p className="text-truncate">{product.detail}</p>
                    <p className="item-price saved-price">
                      ${product.price}
                      {product.quantity > 1 && (
                        <span className="price-total">
                          {' '}× {product.quantity} = ${(product.price * product.quantity).toFixed(2)}
                        </span>
                      )}
                    </p>
                    <div className="action-buttons">
                      <button
                        className="btn btn-primary"
                        onClick={() => handleMoveToCart(product.id)}
                      >
                        <i className="bi bi-cart-plus" /> Move to Cart
                        {product.quantity > 1 && ` (${product.quantity} items)`}
                      </button>
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleRemoveFromSaved(product.id)}
                      >
                        <i className="bi bi-trash-fill" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="text-center empty-cart">
          <i className="bi bi-cart3" />
          <p>Your cart is empty.</p>
          <p>You have not added any item to your cart.</p>
        </div>
      )}
    </div>
  );
};

export default Cart;
