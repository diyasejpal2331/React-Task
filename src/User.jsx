// function user(props){
//     return(
//         <>
//             <div>
//                 <h1> User's Personal Information</h1>
//                 <p>UserName:{props.name}</p>
//                 <p>UserAge:{props.age}</p>
//                 <p>IsAdmin:{props.status?"Admin":"User"}</p>
//             </div>
//         </>
//     )
// }

import {useState} from "react";
import {useRef} from "react";
function User(user){
    return(
        <>
        {user?
            (<div>
                <h1> User's Personal Information</h1>
                <p>UserName:{user.name}</p>
                <p>UserAge:{user.age}</p>
            </div>):(<p>No user data available</p>)
}
        </>
    )   
}

export default User