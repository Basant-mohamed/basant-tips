import { useEffect, useState } from "react";

const useCounter = (stopValue: number) => {
    const [counter, setCounter] = useState(0);

    useEffect(() => {     
      const intervalId = setInterval(() => {
        if(counter < stopValue){
          setCounter(prev => prev+1)
        } 
        }, 30)
    
      return () => {
        clearInterval(intervalId)
      }
    }, [counter, stopValue])

    return counter;
    
}

export default useCounter;