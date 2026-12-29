import { CartState } from "../context/Context";
import { AiFillDelete } from 'react-icons/ai';
import { AnimatePresence, motion as Motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import "../Pages/Shop/Shop.css";
import "./Cart.css";

const SideCart = () => {

  const navigate = useNavigate();

  const {
    state: { cart }, dispatch
  } = CartState();

  const subtotal = cart.reduce(
  (acc, item) => acc + Number(item.price.replace(/,/g, '')) * item.qty,
  0
);


  // const subtotal = cart.reduce((acc, item) => acc + Number(item.price.replace(/,/g, '')), 0);
  
  const total = subtotal;



  return (
    <div className="cart-container">

      {cart.length > 0 ? (
        <> 
        <h1>Your Cart</h1>
    <AnimatePresence>

          {cart.map((item) => (
            <Motion.div 
              className="cart-item"
              key={item.id}
              layoutId={item.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ overflow: "hidden" }}
              transition={{ opacity: { duration: 0.3 }, layout: { duration: 0.5 } }}>

              <div className="watch-image">
                <img  src={item.src} alt={item.name} />
              </div>

              <div className="price-detail">
                <h3>{item.name}</h3>
                <p className='item-description-cart'>
                  Lorem elit. Laboriosam eius quod
                </p>
                <p className="size">Size: {item.selectedSize}</p>
                <p className="polo-price">{item.price} pkr</p>
              </div>

                              <div className="qty-controls">
                <button
                  className="quantity"
                  onClick={() =>
                    dispatch({
                      type: "CHANGE_CART_QTY",
                      payload: {
                        id: item.id,
                        qty: Math.max(1, item.qty - 1), // prevent going below 1
                      },
                    })
                  }
                >
                  -
                </button>

                <span>{item.qty}</span>

                <button
                className="quantity"
                  onClick={() =>
                    dispatch({
                      type: "CHANGE_CART_QTY",
                      payload: {
                        id: item.id,
                        qty: item.qty + 1
                      },
                    })
                  }
                >
                  +
                </button>
              </div>



              <Motion.span
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.95 }}
                style={{ cursor: "pointer", display: "inline-block" }}
                onClick={() =>
                  dispatch({
                    type: "REMOVE_FROM_CART",
                    payload: item,
                  })
                }
              >
                <AiFillDelete style={{ fill: "grey" }} />


              </Motion.span>



            </Motion.div>
          ))}

      </AnimatePresence>
          <Motion.div

            className="checkout-section"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ overflow: "hidden" }}
            transition={{ opacity: { duration: 0.5 }, layout: { duration: 0.5 } }}>

            <div className="total-section">
                
                <p>Subtotal: {subtotal.toLocaleString()} PKR</p>
                <p className="Total">Total: {total.toLocaleString()} PKR</p>
                
            </div>
            
            <div className="payment-section">
              <p>⚠️ Online or banking transactions are currecntly un available</p>
                  
                  {/* <button onClick={() => navigate("/checkout")}>Checkout</button> */
                  <button onClick={() => navigate("/checkout", { state: { cart } })}>Checkout</button>
}
              {/* <button onClick={() => navigate("/order")}>Checkout</button> */}

                </div>

          
          </Motion.div>
        </>
      ) : (
        <div className="emptyCart">
          <h1>Cart is empty!</h1>
          <p className='empty-cart-paragraph'>Go to the shop and add your favorite item to the cart</p>
        </div>
      )}

    </div>
  );
};

export default SideCart;





