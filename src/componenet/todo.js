import react from "react";
import { useState } from "react"


function TODO() {

    const [data, setData] = useState({})

    const handlechange = (e) => {
       // console.log(e.target.value)
        setData({...data, [e.target.name]:e.target.value})
    
    
    }
    const handleSubmit = () => {
        console.log(data)
    }
    return (
        <div>
            <input name="task" onChange={handlechange}></input>
            <button onClick={handleSubmit}>t</button>
        </div>
    )
}

export default TODO;