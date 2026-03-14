import { createContext } from "react";
export const cartContext = createContext(null);

const CartProvider = ({ children }) => {
  const count = 10;
  return (
    <cartContext.Provider value={{ count }}>{children}</cartContext.Provider>
  );
};
//

export default CartProvider;
