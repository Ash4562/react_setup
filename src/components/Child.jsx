import React, { useEffect, useState } from 'react'

const Child = ({info,subject}) => {
    // console.log("subject",subject);
    //  const [steps, setSteps] = useState(0);
    const [steps,setSteps] = useState(0)

     console.log("steps",steps);
     
    useEffect( ( ) => { 
      console.log("if i walk step print logs");
      
     }, [steps    ] );

  return <>
    {/* <div>
     

    </div> */}
     <div>
      <h2>Steps Taken: {steps}</h2>

      {/* 2. Math inside the setter! Take current steps and add 1 */}
      <button onClick={() => setSteps(steps + 1)}>
       + Walk 
      </button>
      <button onClick={() => setSteps(steps - 1)}>
       - Walk 
      </button>
<br />
      {/* 3. Hard reset back to 0 */}
      <button onClick={() => setSteps(0)}>
        Reset
      </button>
    </div>
  </>
  
}

export default Child
