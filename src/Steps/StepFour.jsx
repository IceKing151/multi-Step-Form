import GobackButton from "../GobackButton";
import ConfirmBtn from "../ConfirmBtn";
import { useNavigate, Link } from "react-router-dom";
import { useContext } from "react";
import { BouquetContext, ServiceContext } from "../App";
import { PriceContext } from "../App";
// import { PriceContext } from "./StepTwo";
// import price from "./StepTwo";

const StepFour = () => {
  var navigate = useNavigate();
  const price = useContext(PriceContext);

  function nextStep5(e) {
    e.preventDefault();
    navigate("/StepFive");
  }

  const goBack = (e) => {
    e.preventDefault();
    navigate(-1);
  };

  let Bouquet = useContext(BouquetContext);

  let Service = useContext(ServiceContext);

  // let price = useContext(PriceContext);

  return (
    <form onSubmit={nextStep5}>
      <h4>Finishing up</h4>

      <p>Double-check everything looks OK before confirming.</p>

      <div className="blue-bg">
        <div>
          <div>
            <p>{Bouquet}</p>

            {/* <p>{price}/{unit}</p> */}
            <p>
              ${price}/{billingTime === "monthly" ? "mo" : "yr"}
            </p>
          </div>

          <Link to="/StepTwo">
            <p>Change</p>
          </Link>

          <p>$9/mo</p>
        </div>

        <hr />

        <div>
          {Service.map((item, index) => (
            <p key={index}>{item}</p>
          ))}
          {/* {Service} */}
        </div>
      </div>

      <div className="sf-btn-flex">
        <GobackButton type="button" onClick={goBack} />
        <ConfirmBtn />
      </div>
    </form>
  );
};

export default StepFour;
