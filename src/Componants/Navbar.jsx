import PropTypes from 'prop-types';
import { useState } from 'react';
import { Link } from 'react-router-dom';


export default function Navbar({mainpage="Set the main page",Mode, setmode,alert,showalert}){

    const[navmode,setNavmode]=useState(false);

    const handleSwitch = (event) => {
        const isDark = event.target.checked;
        if(isDark){
            setmode("dark");
            showalert( "dark mode enabled","success");
            document.title="Dark mode enabled"
        }else{
            
            setmode("light");
            showalert( "light mode enabled","success");
        }
        
       

        
    };


    return(
        <nav className="navbar md:navbar-expand bg-1 " data-bs-theme={Mode }>
            <div className="container-fluid">
                 <i className="fas fa-biohazard" ></i>
                <a className="navbar-brand" href="#">Hazard Management</a>
                <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon" aria-hidden="true"></span>
                </button>
                <dialog className="drawer drawer-end" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
                <div className="drawer-header">
                    <h5 className="drawer-title" id="navbarDrawerLabel">Masters</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
                </div>
                <div className="drawer-body mb-2 md:mb-3" style={{color: Mode=="dark"? "white" : "black"}}>
                    <ul className="nav navbar-nav me-auto">
                    <li className="nav-item">
                        <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#">{mainpage}</a>
                    </li>

                    <li className="nav-item">
                        <Link className="nav-link" to="/about">About</Link>
                    </li>
                    <li className="nav-item">
                        <button className="nav-link" type="button" data-bs-toggle="menu" aria-expanded="false">
                        Reports
                        </button>
                        <div className="menu">
                        <a className="menu-item" href="#">Action</a>
                        <a className="menu-item" href="#">Another action</a>
                        <hr className="menu-divider"/>
                        <a className="menu-item" href="#">Something else here</a>
                        </div>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link disabled" aria-disabled="true">Disabled</a>
                    </li>
                    </ul>
                    <form className="hstack gap-2" role="search" style={{"maxWidth": "500px"}}>
                    <input className="form-control" type="search" placeholder="Search" aria-label="Search"/>
                    <button className="btn-solid btn-icon theme-secondary" type="submit">
                        <svg className="bi" width="16" height="16"><use href="#search" /> Search</svg>
                    </button>
                    <div className="switch" >
                        <input type="checkbox" value="" id="switch" role="switch" checked={Mode === "dark"}
                    onChange={handleSwitch} switch aria-label="..."/>
                        
                        </div>
                         <label htmlFor="switchMdLabel">{Mode}</label>
                    </form>
                </div>
                </dialog>
    </div>
    </nav>
    )

}

Navbar.PropTypes={
    mainpage: PropTypes.string
}



