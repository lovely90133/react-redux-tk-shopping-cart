import { useDispatch, useSelector } from "react-redux";
import productList from "../data/productList.json";
import "../styles/cart.scss";
import { cartActions } from "../store/slices/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const { cartProductIDs, savedForLaterIDs } = useSelector(
    (state) => state.cart
  );
  console.log("productList", productList);
  console.log("cartProductIDs", cartProductIDs);
  console.log("savedForLaterIDs", savedForLaterIDs);

  const cartProducts = productList.products.filter((product) =>
    cartProductIDs.includes(product.id)
  );

  const savedProducts = productList.products.filter((product) =>
    savedForLaterIDs.includes(product.id)
  );

  const totalPrice = cartProducts.reduce(
    (total, product) => total + product.price,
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

  console.log("cartProducts", cartProducts);
  console.log("savedProducts", savedProducts);

  const hasItems = cartProducts.length > 0 || savedProducts.length > 0;

  return (
    <div className="cart">
      {hasItems ? (
        <>
          {cartProducts.length > 0 && (
            <div className="cart-product">
              <h3 className="header">
                Items in cart ({cartProducts.length})
              </h3>
              {cartProducts.map((product) => (
                <div key={product.id} className="row">
                  <img
                    className="item-image"
                    src={product.imageUrl}
                    alt="product"
                  />

                  <div className="item-info">
                    <h4>{product.name}</h4>
                    <p className="text-truncate">{product.detail}</p>
                    <p className="item-price">${product.price}</p>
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
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {totalPrice > 0 && (
                <div className="total-section">
                  <p className="total-price">Total: ${totalPrice}</p>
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

          {savedProducts.length > 0 && (
            <div className="saved-for-later">
              <h3 className="header">
                Saved for Later ({savedProducts.length})
              </h3>
              {savedProducts.map((product) => (
                <div key={product.id} className="row saved-row">
                  <img
                    className="item-image"
                    src={product.imageUrl}
                    alt="product"
                  />

                  <div className="item-info">
                    <h4>{product.name}</h4>
                    <p className="text-truncate">{product.detail}</p>
                    <p className="item-price saved-price">${product.price}</p>
                    <div className="action-buttons">
                      <button
                        className="btn btn-primary"
                        onClick={() => handleMoveToCart(product.id)}
                      >
                        <i className="bi bi-cart-plus" /> Move to Cart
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
