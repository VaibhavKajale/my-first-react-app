import { useState } from "react";
import PropTypes from 'prop-types'
import { BrowserRouter as router, Routes, Route, Link } from 'react-router-dom';

import Navbar from './Componants/Navbar';
import About from './Componants/About';
import Textform from './Componants/TextForm';
import Alert from "./Componants/Alert";


export default function Harry(){

    const[mode,setmode]=useState("light");

    if(mode=="dark"){
        document.body.style.backgroundColor='#2f4f70'
    }else{
         document.body.style.backgroundColor='white'
    }

    const[alert,setAlert]=useState(null);

    function showalert(message,type){
        setAlert({
            message:message,
            type: type
        })  

        setTimeout(() => {
            setAlert(null);
        }, 1500);
    }

    

   
    return(
       

        <div >
        <Navbar mainpage="Trend" Mode={mode}  setmode={setmode} alert={alert} showalert={showalert}/>
        
        <div className="container my-3"  style={{ margin: "0 auto", padding: "10px" }}>
        
       

            <Routes>
                <Route exact path="/" element={<Textform Heading="Make Uppercase the text" Mode={mode} alert={alert} showalert={showalert}/>} />
                <Route exact path="/about" element={<About />} />
                <Route exact path="/Textutil" element={<Textform Heading="Make Uppercase the text" Mode={mode} alert={alert} showalert={showalert}/>} />
            </Routes>
         <Alert alert={alert}  />
        </div>
        </div>
     

    )

}