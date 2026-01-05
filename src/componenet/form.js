import React from "react";
import { useState } from "react";


function Form() {
    //var dt = {}
    const [data, setData] = useState({})
    const handlechange = (e) => {
         setData({
       ...data,
        [e.target.name]: e.target.value
    });
       //dt[e.target.name] = e.target.value
    }
     const handleSubmit = (e) => {
        e.preventDefault()
        console.log(data.value)
        //console.log(dt.test1, dt.teste2)
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name="test1" placeholder="enter your name" onChange={handlechange} />
             <input type="email"  name="teste2" placeholder="enter your email" onChange={handlechange}/> 
                <button type="submit">submit</button>
            </form>
        </div>
    );
}

export default Form;



