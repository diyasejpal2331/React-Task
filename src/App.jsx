import './App.css'
// import Footer from './Demo.jsx'
// import { header, sidebar} from './Demo.jsx'
// import './common.css'
import './App.jsx'
//import Navbar from 'react-bootstrap/Navbar';
import Registration from './Registration.jsx'
//import Loop from './Loop.jsx'
//import EffectHook from './Effect_Hook.jsx'
// import Login from './Login.jsx'
//import User from './User.jsx'
import { useState } from "react";
//import Button from 'react-bootstrap/Button';
//import Registration_Form from './Registration_Form.jsx';

// or less ideally

function App() {
  // const [login,setLogin]=useState(false);
  const [user,setUser]=useState("");
  return (
    <>
    <div>
        <Registration setUser={setUser}/> 
        {/* <Registration_Form/> */}
         {/* <User user={user}/> */}
         {/* <FormExample/> */}
         {/* <Loop/> */}
         {/* <EffectHook/> */}
    </div>  
    {/* <div>
      <User name="Diya Sejpal" age={22} IsAdmin={false} />
      <Login login={login} setLogin={setLogin}/>
      <Login username={username} setUsername={setUsername}/>
      </div> */}
    </>
  );
}

// function Main1() {
//   return (
//     <>
//       <div>
//         <Home />
//         <ContactUs />
//       </div>
//     </>
//   );
// }

// function Home() {
//   return (
//     <>
//       <h1>Home Page</h1>
//       <p>Welcome to the home page!</p>
//     </>
//   );
// }

// function ContactUs() {
//   return (
//     <>
//       <h1>Contact Us</h1>
//       <p>Get in touch with us!</p>
//     </>
//   );
// }
export default App
