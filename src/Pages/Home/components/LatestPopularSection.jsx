// import ListPage from '@/constants/ListPage'
// import React from 'react'
// import ListPage from '@/constants/ListPage'
// import { drinkList, iceCreamList  } from '@/constants/App'

// function LatestPopularSection() {
//   return (
//    <div>
//      const drinkArray = drinkList.slice(0,5);
//     const iceCreamArray = iceCreamList.slice(0,5);

//   return 
    
//     <div className='mt-4'> 
//     <h1 className="text-3xl font-bold border-b-2 pb-4 mt-10">Most Popular</h1>
//   <ListPage  list   = {drinkArray }  /> 
//   <ListPage list = {iceCreamArray} /> 
  
//   </div>
//    </div>
//   )
// }

// export default LatestPopularSection

import React from 'react';
import ListPage from '@/constants/ListPage'; // Ensure the path to ListPage is correct
import { drinkList, iceCreamList } from '@/constants/App'; // Ensure the path to App is correct

function LatestPopularSection() {
  // Declare variables here
  const drinkArray = drinkList.slice(5,10);
  const iceCreamArray = iceCreamList.slice(5, 10);

  return (
    <div className="mt-4">
      <h1 className="text-3xl font-bold border-b-2 pb-4 mt-10">Latest Popular</h1>
      
      {/* Render ListPage with drinkArray */}
      <ListPage list={drinkArray} />

      {/* Render ListPage with iceCreamArray */}
      <ListPage list={iceCreamArray} />
    </div>
  );
}

export default LatestPopularSection;
