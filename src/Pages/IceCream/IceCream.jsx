
import React from 'react';
import Layout from '@/layout/Layout';
import { iceCreamList } from '@/constants/App';
import ListPage from '@/constants/ListPage';

function IceCream() {
  return (
    <Layout title="Ice Creams"> {/* Pass the title prop */}
      <div className='mt-4'><h1 className=' text-3xl font-bold border-b-2 pb-4 mt-10 '> Ice-Cream Menu </h1>
      <ListPage list={ iceCreamList } />  </div> 
    </Layout>
  );
}

export default IceCream;
