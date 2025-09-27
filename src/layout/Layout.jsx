// import React from 'react'
// import Navbar from './Navbar'
// import { APP_BG_COLOR } from '@/constants/App'

// function Layout({childern}) {
//   return (
//     <>
//     <Navbar /> 
//     <div className={' w-full min-h-screen max-h-full flex flex-col px-40 pt-4 pb-20 ${ APP_BG_COLOR  }' }>
//         {childern}
//     </div>
//     </>
  
//   )
// }

// export default Layout




// import React from 'react';
// import Navbar from './Navbar';
// import { APP_BG_COLOR } from '@/constants/App';
// import useTitle from '@/layout/hooks/useTitle';
// import { APP_NAME } from '@/constants/App';
 
// function Layout({ children , title }) { // Fixed typo: "childern" -> "children"
//   useTitle ('$ { title } | $ { APP_NAME }')
//   return (
//     <>
//       <Navbar />
//       <div className={`w-full min-h-screen max-h-full flex flex-col px-40 pt-4 pb-20 ${APP_BG_COLOR}`}>
//         {children} {/* Render the children correctly */}
//       </div>
//     </>
//   );
// }

// export default Layout;
    

import React from 'react';
import Navbar from './Navbar';
import { APP_BG_COLOR } from '@/constants/App';
import useTitle from '@/layout/hooks/useTitle';
import { APP_NAME } from '@/constants/App';
 
function Layout({ children, title }) {
  
  useTitle(`${title} | ${APP_NAME}`); // Corrected template literals
  return (
    <>
      <Navbar />
      <div className={`w-full min-h-screen max-h-full flex flex-col px-40 pt-4 pb-20 ${APP_BG_COLOR}`}>
        {children}
      </div>
    </>
  );
}

export default Layout;
