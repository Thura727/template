
// import { Children, createContext, useContext } from "react";
// const CartContext  = createContext();

// const CartProvider = ({Children}) => {


//     return <CartContext.Provider>
//         {Children}
//     </CartContext.Provider>
// };

// const useCart = () => {
//     return useContext(CartContext);
// };

// export { CartProvider , useCart }; 
    
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartItem, setCartItem] = useState([]); // Example cart state
  const [totalItem, settotalItem] = useState(0); 
  const [totalCost, setTotalCost] = useState(0);

  
//   const addToCart = (newItem) => {

//     const initialNewItem  = newItem ;
//     const existingItem = cartItem.find((item) => item.id === newItem.id);

//     if(existingItem) {
//         const updatedItems = cartItem.map((item) =>

//             item.id === newItem.id 
//             ? {
//                 ...item , 
//                 count: item.count + newItem.count , 
//                 price: (item.count + 1 ) * initialNewItem.price,

//             }
//             : item  
//         );
//         setCartItem(updatedItems)
//     }else {
//         setCartItem([...cartItem, newItem])
//     }
    
//     setCartItem([...cartItem , newItem])
//   };

//   const getTotalItem = () => {
//     return cartItem.reduce((total, item ) => total + item.count , 0);

//   };


const addToCart = (newItem) => {
    const existingItem = cartItem.find((item) => item.id === newItem.id);
  
    if (existingItem) {
      // If the item exists, increment its count by 1 and adjust its price accordingly
      const updatedItems = cartItem.map((item) =>
        item.id === newItem.id
          ? {
              ...item,
              count: item.count + 1, // Increment count by 1
              price: (item.count + 1) * (item.price / item.count), // Adjust price for the updated count
            }
          : item
      );
      setCartItem(updatedItems);
    } else {
      // If the item is new, add it to the cart with an initial count of 1
      setCartItem([...cartItem, { ...newItem, count: 1 }]);
    }
  };

  const handleReduce = (cartItem) => {
    const initial = cartItem ; 
    if(cartItem.count == 1 ) {
        setCartItem(prevCart => prevCart.filter(item => item.id != cartItem.id )); 
    }

  }
  
  // get total item 
  const getTotalItem = () => {
    // Calculate the total count of all items in the cart
    return cartItem.reduce((total, item) => total + item.count, 0);
  };


  // get total Cost 
  const getTotalCost  = () => {

    return cartItem.reduce((total , item) => total + item.price , 0 );
  };



  

  useEffect(() => {
    const newTotalItems = getTotalItem();
    settotalItem(newTotalItems);

    const newTotalCost = getTotalCost();
    setTotalCost(newTotalCost);

  } , [cartItem])

  return (
    <CartContext.Provider value={{ 
        cartItem,  
        addToCart,
        totalItem, 
        totalCost,
        handleReduce, 
          
     }}>
      {children}
    </CartContext.Provider>
  );
};

const useCart = () => {
  return useContext(CartContext); // Fixed typo
};

export { CartProvider, useCart };
