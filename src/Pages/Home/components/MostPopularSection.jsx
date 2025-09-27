import React from 'react'
import ListPage from '@/constants/ListPage';
import { drinkList, iceCreamList } from '@/constants/App';


function MostPopularSection() {
    const drinkArray = drinkList.slice(1,5);
    const iceCreamArray = iceCreamList.slice(1,5);

  return (
    
    <div className='mt-4'> 
    <h1 className="text-3xl font-bold border-b-2 pb-4 mt-10">Most Popular</h1>
  <ListPage  list   = {drinkArray }  /> 
  <ListPage list = {iceCreamArray} /> 
 
  
  </div>
  ) 
}

export default MostPopularSection


