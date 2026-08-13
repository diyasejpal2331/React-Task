export default function Login({login,setLogin,username,setUsername})
{
    const [name,setName]=useState("");
    const Checked=()=>
    {
        setLogin(true);
        setUsername(name);
    }
    return(
        <>
            <div>
                <h1>Welcome {username}</h1>
                <input type="text" placeholder="Enter UserName" value={name} onChange={(e)=>(setName(e.target.value))}/>
                <input type="password" placeholder="Enter Password" />
                <button onClick={Checked}>Login</button>
            </div>
            {/* <p>{login}</p>
            <button onClick={handleOk}>Click</button> */}
        </>
    );
}
