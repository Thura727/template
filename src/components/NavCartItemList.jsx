import { useCart } from '@/context/CartContext';
import Lottie from 'lottie-react';
import EMPTYCART from "@/assets/lottie/emptycart.json"
import NavCartItem from '@/components/NavCartItem';

function NavCartItemList() {

  const {cartItem , totalCost  } =   useCart();
  return (
    // <div className={'flex flex-col items-center overflow-auto $ {cartItem.length  == 0 &&  'h-[400px]' } max-h-[500px]'}
    // >
    //     abd
    // </div>

    <div
  className={`flex flex-col items-center overflow-auto ${
    cartItem.length === 0 ? 'h-[400px]' : ''
  } max-h-[500px]`}
>
    {
        cartItem.length    == 0 &&  <div className=' w-full h-full p-4 '>
            <Lottie  animationData={EMPTYCART } loop = {true}/> 
            </div>
    }


    {

        cartItem.map((item , index ) => (
            <NavCartItem item = {item } key={index } /> 
        ))
    }

    {
        cartItem.length > 0  &&     (
        <div className='w-full bg-white sticky bottom-0 flex flex-col '> 
        <div className='w-full sticky p-2  flex flex-row items-center justify-between '> 
            <span className=' text-black '>Total Cost  </span>
            <span className='text-blue-600'>{totalCost} $ </span>
             </div>
        
        
         </div>



        )
    }

</div>

  )
}

export default NavCartItemList;