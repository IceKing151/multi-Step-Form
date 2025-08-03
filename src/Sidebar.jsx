import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
// import { Router } from "react-router-dom";

const Sidebar = () => {
   let [filter, setFilter] = useState('/StepOne');
   
   let location = useLocation();

   const Filters = [
     {id: '1', path: '/StepOne'},
     {id: '2', path: '/StepTwo'},
     {id: '3', path: '/StepThree'},
     {id: '4', path: '/StepFour'}
   ]

   function fetchData () {
        const currentFilter = Filters.find((filter) => location.pathname.includes(filter.path));
     setFilter(currentFilter ? currentFilter : '');
   }

   useEffect(() => {fetchData()}, [location]);

    return(
    <div>
        <div className="sidebar">
            <div className="d-flex-s">
                <span className={`icon ${filter === '/StepOne' ? 'selected-filter' : ''}`}>1</span>
                <div>
                    <p className="step-no">Step 1</p>
                    <h4 className="step-text">Your info</h4>
                </div>
            </div>

           <div className="d-flex-s">
                <span className={`icon ${filter === '/StepTwo' ? 'selected-filter' : ''}`}>2</span>
                <div>
                    <p className="step-no">Step 2</p>
                    <h4 className="step-text">Select plan</h4>
                </div>
            </div>

            <div className="d-flex-s">
                <span className={`icon ${filter === '/StepThree' ? 'selected-filter' : ''}`}>3</span>
                <div>
                    <p className="step-no">Step 3</p>
                    <h4 className="step-text">Add-ons</h4>
                </div>
            </div>

            <div className="d-flex-s">
                <span className={`icon ${filter === '/StepFour' ? 'selected-filter' : ''}`}>4</span>
                <div>
                    <p className="step-no">Step 4</p>
                    <h4 className="step-text">Summary</h4>
                </div>
            </div>
        </div>
    </div>
    
    )
}

export default Sidebar;