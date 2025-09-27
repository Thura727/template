import React from 'react';
import Layout from '@/layout/Layout'; // Ensure this path is correct
import ListPage from '@/constants/ListPage';
import { drinkList } from '@/constants/App';

function DrinkPage() {
  return (
    <Layout title={'drinks'}>
     <div className='mt-4'><h1 className=' text-3xl font-bold border-b-2 pb-4 mt-10 '> Drink Menu </h1>
     <ListPage list={ drinkList } />  
     
      </div>
    </Layout>
  );
}

export default DrinkPage;
