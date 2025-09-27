// import { useEffect } from "react";

// function useTitle(title){

//     useEffect(() => {

//     document.title = title;


//     },[title])
// }

// export default useTitle;

import { useEffect } from "react";

function useTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]); // Ensure dependencies are correctly specified
}

export default useTitle;
