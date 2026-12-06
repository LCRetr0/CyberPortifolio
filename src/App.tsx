import "./styles/App.css";
import "./styles/index.css";
import { useState } from "react";

export function App() {

 {/*Here i put the constants*/}
const [isScreenTurnedOn, setIsScreenTurnedOn] = useState(true);






{/*Here i put the functions*/}
  const handleToggleScreen = () => {
    setIsScreenTurnedOn((prev) => !prev);
  };






  return (
     <div className="main" id="computer-main">
      <div style={{ width: "100vw", height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
			{/* This is my div of the screen, i'll be comment the all code for help u, ok?*/}
      {!isScreenTurnedOn ? (
       <div className="Screen-container">
       <div className="Screen-bg"/></div>
            
      ) : (<div className="computer-screen screen-off-effect" />)}



        <button
          type="button"
          className={`Button ${!isScreenTurnedOn ? "button-screen-off" : ""}`}
          onClick={handleToggleScreen}
        >
          {isScreenTurnedOn}
        </button>
 
   
        </div>
{/*Close the main*/}
    </div> 
  );
}

export default App;