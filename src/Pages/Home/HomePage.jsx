// import { drinkList } from '@/constants/App';
// import Layout from '@/layout/Layout';
// import React from 'react';
// import { APP_COLOR } from '@/constants/App';

// function HomePage() {

//   const drinkArray  =  drinkList.slice(0,5);
//   // console.log(drinkArray);
//     return ( 
//    <Layout title={ "Home"}>

//     <h1 className=' w-full text-6xl font-bold border-b-4 pb-8 mt-10 '> Today Recipes 
//     </h1>

//    <div> 
//      <h1 className=' text-3xl font-bold border-b-2 pb-4 mt-10 '> Most Popular </h1>

//      {
//       drinkArray.map((item) =>(
  
//         <div key = {item.id} className={'p-4 border-2 flex flex-col rounded-md ${ APP_COLOR  }  '}> 
//         <img src="" alt="" />
//         <div>
//           <span>{item.name}</span>
//           <span>{item.price}</span>
//         </div>

//         </div>  
//       ))}
//    </div>
//    </Layout>
//   )
// }

// export default HomePage;  

import Layout from '@/layout/Layout';
import React from 'react';
import MostPopularSection from '@/Pages/Home/components/MostPopularSection';
import LatestPopularSection from '@/Pages/Home/components/LatestPopularSection';
   

function HomePage() {
  
  return (
    <Layout title={"Home"}>
      <h1 className="w-full text-6xl font-bold border-b-4 pb-8 mt-10">
        Today Recipes
      </h1>

      <MostPopularSection /> 
      <LatestPopularSection /> 

    </Layout>
  );
}

export default HomePage;
