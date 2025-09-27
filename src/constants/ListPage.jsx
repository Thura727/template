// import React from 'react'
// import { APP_COLOR } from './App'
// function ListPage({list}) {
//   return (


//     <div className='grid grid-cols-6 mt-4  '>   {list.map((item) => (
//         <div
//           key={item.id}
//           className={`p-4 border-2 flex flex-col  items-center rounded-md ${APP_COLOR}`} // Fixed template literal usage
//         >
//           <img src={item.image } alt=""  className='w-[80%]'/>
//           <div className='w-full flex sm:flex-wrap items-center justify-between  p-2 '>
//             <span className=' text-xl w-5/6 tecxt-gray-400 font-semibold '>{item.name}</span>
//             <span className=' text-xl w-1/6  tecxt-blue-400 font-semibold '>{item.price}</span>
//           </div>
//           <div>
//             <span className={' className="flex w-full mt-4 items-center justify-center border-2 border-black-500 bg-gray-950 text-white py-2 rounded-md font-semibold hover:bg-blue-600 hover:border-blue-600 transition duration-300"'}
//             > 
//             Add to Cart </span>
//           </div>
//         </div>
//       ))}
//       </div>
//   )
// }

// export default ListPage




// import React from 'react';
// import { APP_COLOR } from './App';

// function ListPage({ list }) {

//    const {addToCart  , cartItem }  = useCart(); 
//    console.log(cartItem);
//   return (
//     <div className="grid grid-cols-6 gap-4 mt-4">
//       {list.map((item) => (
//         <div
//           key={item.id}
//           className={`p-4 border-2 flex flex-col items-center rounded-md ${APP_COLOR}`}
//         >
//           {/* Image */}
//           <img src={item.image} alt={item.name} className="w-[80%]" />
          
//           {/* Name and Price */}
//           <div className="w-full flex flex-wrap items-center justify-between p-2">
//             <span className="text-xl w-5/6 text-gray-400 font-semibold">
//               {item.name}
//             </span>
//             <span className="text-xl w-1/6 text-blue-400 font-semibold">
//               {item.price}$ 
//             </span>
//           </div>
          
//           {/* Add to Cart Button */}
//           <div>
//             <button
//               className="flex w-full mt-4 items-center justify-center border-2 border-black bg-gray-900 text-white py-2 rounded-md font-semibold hover:bg-blue-600 hover:border-blue-600 transition duration-300"
//             //   onClick={() => console.log(`${item.name} added to cart!`)} // Example onClick handler
//                 onClick={() => addToCart(item)}
//             >
//               Add to Cart
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default ListPage;

import React from 'react';
import { useCart } from '../context/CartContext'; // Adjust the path
import { APP_COLOR } from './App';

function ListPage({ list }) {
  const { addToCart, cartItem } = useCart();

  return (
    <div className="grid grid-cols-6 gap-4 mt-4">
      {list.map((item) => (
        <div
          key={item.id}
          className={`p-4 border-2 flex flex-col items-center rounded-md ${APP_COLOR}`}
        >
          <img src={item.image} alt={item.name} className="w-[80%]" />
          <div className="w-full flex flex-wrap items-center justify-between p-2">
            <span className="text-xl w-5/6 text-gray-400 font-semibold">{item.name}</span>
            <span className="text-xl w-1/6 text-blue-400 font-semibold">{item.price}$</span>
          </div>
          <button
            className="flex w-full mt-4 items-center justify-center border-2 border-black bg-gray-900 text-white py-2 rounded-md font-semibold hover:bg-blue-600 hover:border-blue-600 transition duration-300"
            onClick={() => addToCart(item)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ListPage;
