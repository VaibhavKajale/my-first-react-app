import { useState } from "react";
import '../CSS/Alert.css';

 export default function Alert({alert}){

    

    return(
       
           <div className="alert-container">
            {alert && (
                <div className={`alert theme-${alert.type}`} role="alert">
                    <strong>{alert.type}</strong>: {alert.message}
                </div>
            )}
        </div>
    );

}