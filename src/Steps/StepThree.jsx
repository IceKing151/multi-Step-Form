import GobackButton from "../GobackButton";
import NextstepButton from "../NextstepButton";
import { useNavigate } from "react-router-dom";
// import { useState } from "react";

const StepThree = function ({extra, setExtra}) {
    var navigate = useNavigate();

    function nextStep4 (e) {
        e.preventDefault();
        navigate('/StepFour');
    }

    const goBack = (e) => {
        e.preventDefault();
        navigate(-1);
    }

    const Online = (e) => {
      if (e.target.checked) {
        setExtra([ 'Online service', ...extra]);
      } 
      else {
        setExtra(extra.filter(item => item !== 'Online service'));
      } 
    }

    const Larger = (e) => {
      if (e.target.checked) {
        setExtra([...extra, 'Larger storage']);
      } 
      else {
        setExtra(extra.filter(item => item !== 'Larger storage'));
      } 
    }

    const Profile = (e) => {
      if (e.target.checked) {
        setExtra([...extra, 'Customizable profile']);
      } 
      else {
        setExtra(extra.filter(item => item !== 'Customizable profile'));
      } 
    }

    // var [extra, setExtra] = useState(null);

    return (
        <form onSubmit={nextStep4}>
            <h3>Pick add-ons </h3>

            <p>Add-ons help enhance your gaming experience.</p>

            <div className="containersth-Irving">
                <input type="checkbox" onChange={Online} checked={extra.includes('Online service')}/>

                <div>
                    <h6>Online service</h6>
                    <p>Access to multiplayer games</p>
                </div>

                <p className="price-margin-sth">+$1/mo</p>
            </div>

            <div className="containersth-Irving">
                <input type="checkbox" onChange={Larger} checked={extra.includes('Larger storage')}/>

                <div>
                    <h6>Larger storage</h6>
                    <p>Extra 1TB of cloud save</p>
                </div>

                <p className="price-margin2-sth">+$2/mo</p>
            </div>

            <div className="containersth-Irving">
                <input type="checkbox" onChange={Profile} checked={extra.includes('Customizable profile')}/>

                <div>
                    <h6>Customizable profile</h6>
                    <p>Custom theme on your profile</p>
                </div>

                <p className="price-margin3-sth">+$2/mo</p>
            </div>

            <div className="sth-btn-flex">
                <GobackButton type="button" onClick={goBack} />
                <NextstepButton disabled={extra.length === 0}/>
            </div>
        </form>
    )
}

export default StepThree;