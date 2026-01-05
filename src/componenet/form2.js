import React from "react";
import { useState } from "react";


function Form2() {

    
     //var data = {}
     const [data, setData] = useState([])

    const handlechange = (e) => {
        setData ({ name: data.name , email : data.email, [e.target.name]: e.target.value})
        //data[e.target.name] = e.target.value
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(data)
    }

    return(
        <div>
            <form onSubmit={handleSubmit}>
                <input name="name" onChange={handlechange}></input>
                <input name="email" onChange={handlechange}></input>
                <button type="submit">submit</button>
            </form>
        </div>
    );

}

export default Form2;