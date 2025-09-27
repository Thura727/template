// import React, { Fragment } from 'react';
// import { PRIMARY_COLOR , SECONDARY_COLOR } from '@/constants/App';
// import LOGO from '@/assets/logo/drinking-logo.jpg';
// import { Link } from 'react-router-dom';
// import { Menu, Transition } from '@headlessui/react';

// function Navbar() {
//   return ( 

// <div
//   className={`w-full ${PRIMARY_COLOR}   ${SECONDARY_COLOR} px-40 py-4 flex justify-between items-center`}
// >


//     <div className='flex items-center '> 
//         {/* <img src={LOGO} alt='' className='mr-2 h-10 w-10  ' />  */}
//         <img src={LOGO} alt='' className='h-10 w-10' style={{ margin: '20px' }} />

//         </div> 



//     <div className=' flex items-center text-lg font-semibold '>
//         <Link to ="/"   className='mr-4 '> Home</Link>
//         <Link to ="/drinks"   className='mr-4 '> Drink </Link>
//         <Link to ="/icecream"   className='mr-4 '> Ice-Cream</Link>
//         {/* <Link to ="/cart"   className='mr-4 '> Cart </Link> */}


//         <div> 
//           <Menu>
//   <Menu.Button>More</Menu.Button>

//   {/* Use the `Transition` component. */}
//   <Transition as={Fragment }
//     enter="transition duration-100 ease-out"
//     enterFrom="transform scale-95 opacity-0"
//     enterTo="transform scale-100 opacity-100"
//     leave="transition duration-75 ease-out"
//     leaveFrom="transform scale-100 opacity-100"
//     leaveTo="transform scale-95 opacity-0"
//   >
//     <Menu.Items>
//       <Menu.Item>   </Menu.Item>
     
//     </Menu.Items>
//   </Transition>
//   </Menu>
// </div>
//     </div>
// </div>

//   )
// }

// export default Navbar;


import React, { Fragment } from 'react';
import { PRIMARY_COLOR, SECONDARY_COLOR } from '@/constants/App';
import LOGO from '@/assets/logo/drinking-logo.jpg';
import { Link } from 'react-router-dom';
import { Menu, Transition } from '@headlessui/react';
import { useCart } from '@/context/CartContext';
import NavCartItemList from '@/components/NavCartItemList';

function Navbar() {
  const {totalItem} = useCart();
  return (
    <div
      className={`w-full ${PRIMARY_COLOR} ${SECONDARY_COLOR} px-40 py-4 flex justify-between items-center`}
    >
      {/* Logo Section */}
      <div className="flex items-center">
        <img src={LOGO} alt="Logo" className="h-10 w-10" style={{ margin: '20px' }} />
      </div>

      {/* Navigation Links */}
      <div className="flex items-center text-lg font-semibold">
        <Link to="/" className="mr-4">
          Home
        </Link>
        <Link to="/drinks" className="mr-4">
          Drinks
        </Link>
        <Link to="/icecream" className="mr-4">
          Ice-Cream
        </Link>

        {/* More Menu */}
        <div>
          <Menu as="div" className=" relative inline-block text-left ">
            <Menu.Button className=" relative w-full justify-center ">Cart 
                <span className=' absolute -top-2 -left-2 text-sm font-normal text-white bg-blue-600 rounded-md  '>
               {totalItem}

                </span>
              
                 </Menu.Button>

            {/* Transition for Menu Items */}
            <Transition
            as={Fragment}
              enter="transition duration-100 ease-out"
              enterFrom="transform scale-95 opacity-0"
              enterTo="transform scale-100 opacity-100"
              leave="transition duration-75 ease-out"
              leaveFrom="transform scale-100 opacity-100"
              leaveTo="transform scale-95 opacity-0"
            >
              <Menu.Items className="absolute mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
               <NavCartItemList/> 


              </Menu.Items>
            </Transition>
          </Menu>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
