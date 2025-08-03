import Tick from '../Steps/icon-thank-you.svg';

var StepFive = function () {
    
    return (
        <form>
        <div className='sfi-container'>
            <img src={Tick} alt="" className='tick-img'/>

            <h2>Thank you!</h2>

            <p>
                Thanks for confirming your subscription! We hope you have fun
                using our platform. If you ever need support, please feel free
                to email us at support@loremgaming.com.
            </p>
        </div>
        </form>
    )
}

export default StepFive;