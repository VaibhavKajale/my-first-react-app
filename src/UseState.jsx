
import { useEffect, useState } from 'react';
import './CSS/UseState.css';

const style = {
    page: {
        color: 'blue'
    },
    font: {
        color: 'white'
    }
};

const image = {
    name: 'Jennifer Sofia',
    src: 'https://react.dev/images/docs/scientists/yXOvdOSs.jpg',
    imagesize: 90
};


const Citylist=[{ city: 'maxico', id: 1,metro : 1},
    {city: 'london', id: 2, metro: 0},
    {city: 'New York', id: 3, metro: 0}
];

export default function UseState() {
    const [counter, setCounter] = useState(0);
    const [age, setAge] = useState(25);
    const [email, setEmail] = useState('test@gmail.com');

    const [disable, makedisable]= useState(false);

    const [count1,setcount]= useState(0);


  

    return (
        <div className="counterdiv">

            <p style={style.page}>Counter: {counter}</p>
            <p style={style.font}>Age: {age}</p>
            <h1>Your email is: {email}</h1>

            <img
                className="imagecss"
                src={image.src}
                alt={'Photo of ' + image.name}
                style={{
                    borderRadius: '50%',
                    width: image.imagesize,
                    height: image.imagesize
                }}
            />

            <div>
                <p>Counter: {counter}</p>
                <Myfunction/>
                <button disabled={disable} onClick={() => {
                    setCounter(counter + 1);
                    setAge(age + 1);
                    setEmail('vaibhav@gmail.com');
                }}>
                   {counter > 0 ?  <p>clicked {counter} times</p> : <p>Increment</p>}  
                   
                </button>

               {useEffect(()=> {
            if(counter >= 5){
                           makedisable(true);
                        }
            })}


                <button onClick={() => setEmail('123@gmail.com')}>
                  Change Email
                </button>
                {checkCounter(counter)}
                {DisplayList()}
                
            </div>
             <button onClick={reset}> RESET </button>

            <div> 
            
                <Myapp count1={count1} onClick={handleclick}/>
                <Myapp count1={count1} onClick={handleclick}/>

            </div>


        </div>

        
    );

    function reset(){
        setCounter(0);
        makedisable(false);
    }

    function Myapp({count1,onClick}){
        return(
            <button onClick={onClick}> click-ed {count1} times</button>
        );
    
    }


    function handleclick(){
        setcount(count1+1);
    }

}

function checkCounter(counter) {
    if (counter > 5) {
        return (
            <div>
                You reached your limit
                <button>Say Hello</button>
            </div>
        );
    } else {
        return (
            <div>
                You're on the top now
            </div>
        );
    }
}

function Myfunction(){
    return (<button onClick={CreateAlert}>
        I'm a button
        </button>);
}


function DisplayList(){

    const list=Citylist.map(map => 
        <li key={map.id}  >
            <button style={
            {color: map.metro ? 'Green': 'blue'}
        }>{map.city}</button>
        </li>
    );

    return (<ul>{list}</ul>);
}

function CreateAlert(){
    alert("button has been clicked");
}

