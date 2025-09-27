// import reactLogo from './assets/react.svg';
// import viteLogo from '/vite.svg';
// import './App.css';
// import { BrowserRouter } from 'react-router-dom';
// import HomePage from '@/Pages/Home/HomePage';
// import DrinkPage from '@/Pages/Home/Drink/DrinkPage';
// import IceCream from '@/Pages/Home/IceCream/IceCream';
// import Cart from '@/Pages/Home/Cart/Cart';

// function App() {
 
//   return (
//    <BrowserRouter>
//       <Routes>
//         <Route path="/" element = {<HomePage /> } /> 
//         <Route path="/drinks" element = {<DrinkPage /> } /> 
//         <Route path="/icecream" element = {<IceCream /> } /> 
//         <Route path="/cart" element = {<Cart /> } /> 
//       </Routes>
//    </BrowserRouter>
//   );
// }

// export default App;

import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
// import Navbar from '@/layout/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; // Added Routes and Route
import HomePage from '@/Pages/Home/HomePage';
import DrinkPage from '@/Pages/Drink/DrinkPage';
import IceCream from '@/Pages/IceCream/IceCream';
import Cart from '@/Pages/Cart/Cart';
import { CartProvider } from './context/CartContext';
  
function App() {
  return (
    <BrowserRouter>
      <CartProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/drinks" element={<DrinkPage />} />
        <Route path="/icecream" element={<IceCream />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
