import {useState} from "react";
import {useRef} from "react";
import { Button } from 'react-bootstrap';

function Registration({setUser})
{
    const[name,setName]=useState("");
    const[age,setAge]=useState("");

    const [username,setUsername]=useState("");
    const  emailRef=useRef("");
    const passwordRef=useRef("");
    const [confirmPassword,setConfirmPassword]=useState("");
    const [finalfname,setFinalfname]=useState("");
    const [finalemail,setFinalEmail]=useState("");

    console.log(emailRef.current.value);
    const handleSubmit=(e)=>{
        e.preventDefault();
        setFinalfname(username);
        setFinalEmail(emailRef.current.value);
        alert(name+" "+age);
        const Details={
           'Name':name,
        'Age':age
        };

        //State lifting up
        setUser(Details);

        //clear
        setName("");
        setAge("");
    }
    return(
        <>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter UserName" value={username} onChange={(e)=>(setUsername(e.target.value))}/><br></br>
            <input type="email" placeholder="Enter Email" ref={emailRef}/><br></br>
            <input type="password" placeholder="Enter Password" ref={passwordRef}/><br></br>
            <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e)=>(setConfirmPassword(e.target.value))}/><br></br>
            <Button type="submit">Register</Button>
        </form>

        {/* <h3>Name::{finalfname}</h3>
        <h3>Email::{finalemail}</h3> */}
        </>
    );
}
export default Registration