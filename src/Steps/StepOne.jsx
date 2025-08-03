import  NextstepButton  from "../NextstepButton";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function StepOne () {
    const navigate = useNavigate();

    let [empty, setEmpty] = useState(true);
    const [empty2, setEmpty2] = useState(true);
    const [empty3, setEmpty3] = useState(true);

    let input1 = document.getElementById('name-input');
    let input2 = document.getElementById('email-input');
    let input3 = document.getElementById('phone-input')
    let error = document.getElementById('error-msg1');

    function nextStep2(e) {
        e.preventDefault();
        if (empty && empty2 && empty3) {
          setEmpty('This field is required');
            setEmpty2('This field is required');
           setEmpty3('This field is required');
        }
         else if (empty && empty2) {
          setEmpty('This field is required');
            setEmpty2('This field is required');
       }
       else if (empty && empty3) {
          setEmpty('This field is required');
           setEmpty3('This field is required');
       }
       else if (empty2 && empty3) {
            setEmpty2('This field is required');
           setEmpty3('This field is required');
       }
       else if (empty) {
          setEmpty('This field is required');
        } 
        else if (empty2) {
            setEmpty2('This field is required');
        }
        else if (empty3) {
           setEmpty3('This field is required');
       }
      
       else if (!empty && !empty2 && !empty3) {
          navigate("./StepTwo");
        }

        else {
            setEmpty(false);
            setEmpty2(false);
            setEmpty3(false);
        }
    }

  const Change = (e) => {
    let value = e.target.value;
    if (value === '') {
        setEmpty('This field is required');
    }
    else {
        setEmpty(false);
    }
  }  
  const Change2 = (e) => {
    let value = e.target.value;
    if (value === '') {
        setEmpty2('This field is required');
    }
    else {
        setEmpty2(false);
    }
  }  
  const Change3 = (e) => {
    let value = e.target.value;
    if (value === '') {
        setEmpty3('This field is required');
    }
    else {
        setEmpty3(false);
    }
  }  

    return <form onSubmit={nextStep2}>
        <h3>Personal info</h3>

        <p className='so-text'>Please provide your name, email address, and phone number.</p>

        <label htmlFor="name-input" className="labelOnei">Name</label> 
        <span className="error-msg-so">{empty && empty}</span> <br />
        <input type="text" className="inputOne" onInput={Change} id='name-input' placeholder="e.g. Stephen King"/>
        <br />

        <label htmlFor="email-input" className="labelOneii">Email Address</label>
        <span className="error-msg-so">{empty2 && empty2}</span> <br />
        <input type="text" className="inputOne" onInput={Change2} id='email-input' placeholder="e.g. stephenking@lorem.com"/> 
        <br />

        <label htmlFor="phone-input" className="labelOne">Phone Number</label>
        <span className="error-msg-so">{empty3 && empty3}</span> <br />
        <input type="text" className="inputOne" onInput={Change3} id='phone-input' placeholder="e.g. +1 234 567 890"/>


        <NextstepButton/>
    </form>
}