import React, {useState, useEffect} from "react";

import "../assests/home.css"

const Home = () => {
  const [boxes, setBoxes] = useState([
    {
      number: 1,
      backColor : "grey" ,
    },
    {
      number: 2,
       backColor : "grey" ,
    },
    {
      number: 3,
       backColor : "grey" ,
    },
    {
      number: 4,
        backColor : "grey" ,
    },
    {
        number: 5,
        backColor : "grey" ,
    },
    {
        number: 6,
        backColor : "grey" ,
    },
    {
        number: 7,
        backColor : "grey" ,
    },
    {
        number: 8,
        backColor : "grey" ,
    },
    {
        number: 9,
        backColor : "grey" ,
    },
    {
        number: 10,
        backColor : "grey" ,
    },
  ]);

const [isRunning, setIsRunning] = useState(false);
const [highlightColor , setHighlightColor ] = useState(true);
const [myColor, setMyColor ] = useState("blue");
const [highLightIndex, setHighLightIndex] = useState();


const handleStart = () =>{
        setIsRunning(true);

        for(let i = 0; i < 10 ; i++){
            const interval = setInterval(()=>{
                setHighLightIndex(i);
            },1000);

            if(i>10){
                clearInterval(interval);
                setIsRunning(false);
            }
        }
            
    }
    const handleStop = () =>{
        setIsRunning(false);
    }

// useEffect(()=>{
    
//     if(isRunning){
//         handleStart();
//     }

// }, [isRunning])



  return (
    <div>

        boxes here 

        {boxes && 
    
        boxes.map((box, index ) =>{
            return <div key = {index}>

                {highlightColor && highLightIndex == index ? (
                    <p className = "box" 
                        style={{backgroundColor: myColor}}
                    > {box.number}</p>
                ): (
                    <>
                    <p className = "box" > {box.number}</p>
                    </>
                )}
    
            </div>
        })
        }

        <button className="startBtn" 
        onClick={handleStart}>
            Start
        </button>

        <button className="stopBtn"
        onClick={handleStop}>
            Stop
        </button>

    </div>
  );
};

export default Home;


// shrey@zenteiq.com
// prabhat@zenteiq.com