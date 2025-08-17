import "./App.css";
import Sidebar from "./Sidebar";
import StepOne from "./Steps/StepOne";
import { StepTwo } from "./Steps/StepTwo";
import StepThree from "./Steps/StepThree";
import StepFour from "./Steps/StepFour";
import StepFive from "./Steps/StepFive";
import { useState, createContext } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { BouquetContext } from "./Steps/StepTwo";

export const BouquetContext = createContext(null);

export let ServiceContext = createContext(null);
export const PriceContext = createContext(null);

function App() {
  let [chosenBouquet, setChosenBouquet] = useState(null);

  var [extra, setExtra] = useState([]);

  // function Bouquet () {
  //    Arcade && setChosenBouquet('arcade')
  //   }

  //   const Bouquet1 = () => {
  //     Advanced && setChosenBouquet('advanced')
  //   }

  //   var Bouquet2 = function () {
  //   Pro && setChosenBouquet('pro')
  // }

  return (
    <>
      <div className="white-card">
        <Router>
          <Sidebar />
          <BouquetContext.Provider value={chosenBouquet}>
            <ServiceContext.Provider value={extra}>
              <Routes>
                <Route path="/" element={<StepOne />}></Route>

                <Route
                  path="/StepTwo"
                  element={
                    <StepTwo
                      chosenBouquet={chosenBouquet}
                      setChosenBouquet={setChosenBouquet}
                    />
                  }
                ></Route>

                <Route
                  path="/StepThree"
                  element={<StepThree extra={extra} setExtra={setExtra} />}
                ></Route>

                <Route path="/StepFour" element={<StepFour />}></Route>
                <Route path="/StepFive" element={<StepFive />}></Route>
              </Routes>
            </ServiceContext.Provider>
          </BouquetContext.Provider>
        </Router>

        {/* <StepOne></StepOne> */}
        {/* <StepTwo/>
          <StepThree/>
          <StepFour/>
          <StepFive/> */}
      </div>
    </>
  );
}

export default App;
