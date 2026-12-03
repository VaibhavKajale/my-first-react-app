import { useState } from "react";
import Alert from "./Alert";

export default function textform({Heading="Enter text to make uppercase",Mode,alert,showalert}){

   

    const[style,setStyle]=useState({
        backgroundColor: "white",
        color: "black"

    })

    const [text,settext]=useState("");
    const [text1,settext1]=useState("Enable Dark Mode");


    



    return(

        
        <div className="form-field" data-bs-theme={Mode}>
            
        <h2 style={{color: Mode=="dark"? "white" : "black"}}>{Heading}</h2>
        <label htmlFor="exampleFormControlTextarea2" className="form-label">Taller textarea</label>
        <textarea className="form-control" id="exampleFormControlTextarea2" rows="10" 
        placeholder={"enter text"} value={text} onChange={HangleOnChange}></textarea>
        <div>
        <button className="theme-primary btn-solid btn-subtle mx-3" style={{color: Mode=="dark"? "white" : "black"}} onClick={Convertuppercase}>Convert to uppercase</button>
        <button className="theme-primary btn-solid btn-subtle mx-3" style={{color: Mode=="dark"? "white" : "black"}}  onClick={Convertlowercase}>Convert to Lowercase</button>
        <button className="theme-primary btn-solid btn-subtle mx-3" style={{color: Mode=="dark"? "white" : "black"}}  onClick={CopyEmailIDs}>Copy Email Id's</button>
        <button className="theme-primary btn-solid btn-subtle mx-3" style={{color: Mode=="dark"? "white" : "black"}}  onClick={Cleartext}>Clear Text</button>

        </div>
        
        <h2 style={{color: Mode=="dark"? "white" : "black"}}>Your Text Summary</h2>
        <p style={{color: Mode=="dark"? "white" : "black"}}>{text.split(' ').length} words and {text.length}</p>
        </div>


    )

    function Convertuppercase(){
        settext(text.toUpperCase())
        
    }

    function Convertlowercase(){
        settext(text.toLowerCase())
        
    }

    function HangleOnChange(event){
      settext(event.target.value);
        
    }


    function Cleartext(){
        settext("")
    }


   async function CopyEmailIDs(){
        let splittext=text.split(" ");
        let emails=[];
        splittext.forEach((e)=>{
            console.log(e);
            if(e.endsWith("@gmail.com")){
                emails.push(e);
            }
        
            });

            let emailids=emails.join(", ");
            console.log(emailids)

            try {
             await navigator.clipboard.writeText(emailids);
                 showalert("Email id's coppied succefully","success")
             } catch (error) {
                console.error("Copy failed:", error);
             }
            
            

        
    }
}

