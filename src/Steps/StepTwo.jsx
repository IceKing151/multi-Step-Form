import Arcade from "../Steps/icon-arcade.svg";
import Advanced from "../Steps/icon-advanced.svg";
import Pro from "../Steps/icon-pro.svg";
import { useState, createContext } from "react";
import "../App.css";
import NextstepButton from "../NextstepButton";
import GobackButton from "../GobackButton";
import { useNavigate } from "react-router-dom";
// import { BouquetContext } from './BouquetContext';

// export const BouquetContext = createContext(null);
// export const PriceContext = createContext();

const StepTwo = ({ chosenBouquet, setChosenBouquet }) => {
  let [toggled, updateToggled] = useState(false);
  var [billingTime, setBillingTime] = useState("monthly");
  let [text, setText] = useState("yearly");
  //   let [Price, setPrice] = useState(null);
  // let [chosenBouquet, setChosenBouquet] = useState(null);

  const toggleBtn = () => {
    updateToggled((t) => !t);
    setBillingTime((bill) => (bill === "monthly" ? "yearly" : "monthly"));
    setText((text) => (text === billingTime ? "2 months free" : ""));
  };

  let navigate = useNavigate();

  const { setPrice } = useContext(PriceContext);

  const nextStep3 = (e) => {
    e.preventDefault();
    navigate("/StepThree");
    // Set the price in context when navigating
    if (chosenBouquet) {
      const selectedPlan = Plans.find((plan) => plan.name === chosenBouquet);
      const price =
        billingTime === "monthly"
          ? selectedPlan.monthlyPrice
          : selectedPlan.monthlyPrice * 10;
      setPrice(price);
    }
  };

  function goBack(e) {
    e.preventDefault;
    navigate(-1);
  }

  var Plans = [
    { name: "Arcade", image: Arcade, monthlyPrice: 9, key: "arcade" },
    { name: "Advanced", image: Advanced, monthlyPrice: 12, key: "advanced" },
    { name: "Pro", image: Pro, monthlyPrice: 15, key: "pro" },
  ];

  return (
    <form onSubmit={nextStep3}>
      <h3>Select your plan</h3>

      <p>You have the option of monthly or yearly billing.</p>

      <div className="bc-container">
        {Plans.map((plan) => {
          const price =
            billingTime === "monthly"
              ? plan.monthlyPrice
              : plan.monthlyPrice * 10;

          let unit = billingTime === "monthly" ? "mo" : "yr";
          return (
            <div
              className={`bouquet-card ${
                chosenBouquet === plan.name ? "selected" : ""
              }`}
              onClick={() => setChosenBouquet(plan.name)}
              key={plan.key}
            >
              <img src={plan.image} alt="" className="image-stwo" />
              <div>
                <h6 className="stwo-h6">{plan.name}</h6>
                <p className="stwo-p">
                  ${price}/{unit}
                </p>
                {billingTime === "yearly" && (
                  <p style={{ margin: "6px 0 0 15px" }}>2 months free</p>
                )}
              </div>
            </div>
          );
        })}

        {/* <div className={`bouquet-card ${chosenBouquet === 'Arcade' ? 'selected' : ''}`} onClick={() => setChosenBouquet('Arcade')}>
                    <img src={Arcade} alt="" className='image-stwo'/>
                    <h6 className='stwo-h6'>Arcade</h6>
                    <p className='stwo-p'>$9/mo</p>
                </div>

                <div className={`bouquet-card ${chosenBouquet === 'Advanced' ? 'selected' : ''}`} onClick={() => (setChosenBouquet('Advanced'))}>
                    <img src={Advanced} alt="" className='image-stwo'/>
                    <h6 className='stwo-h6'>Advanced</h6>
                    <p  className='stwo-p'>$12/mo</p>
                </div>

                <div className={`bouquet-card ${chosenBouquet === 'Pro' ? 'selected' : ''}`}  onClick={() => setChosenBouquet('Pro')}>
                    <img src={Pro} alt="" className='image-stwo'/>
                    <h6 className='stwo-h6'>Pro</h6>
                    <p  className='stwo-p'>$15/mo</p>
                </div> */}
      </div>

      <p className="error-msg"></p>

      <div className="my-container">
        <span>Monthly</span>

        <div className="white-btn-container" onClick={toggleBtn}>
          <button
            type="button"
            className={`white-btn ${toggled ? "toggled" : ""}`}
          ></button>
        </div>

        <span>Yearly</span>
      </div>

      <div className="st-btn-flex">
        <GobackButton type="button" onClick={goBack} />
        <NextstepButton disabled={!chosenBouquet} />
      </div>
    </form>
  );
};

export { StepTwo };
