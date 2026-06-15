import { useState } from "react";
import axios from "axios";

function Preferences() {

 const [username,setUsername] =
 useState("");

 const [theme,setTheme] =
 useState("");

 const save = async () => {

   await axios.post(
     "http://localhost:5000/preferences",
     {
       username,
       theme,
       notifications:true
     }
   );

   alert("Saved");
 };

 return(

  <div className="card">

   <h2>User Preferences</h2>

   <input
    placeholder="Username"
    onChange={(e)=>
      setUsername(e.target.value)
    }
   />

   <br/><br/>

   <input
    placeholder="Theme"
    onChange={(e)=>
      setTheme(e.target.value)
    }
   />

   <br/><br/>

   <input
    placeholder="Notifications"
    onChange={(e)=>
      setTheme(e.target.value)
    }
   />

   <br/><br/>

   <button onClick={save}>
     Save Preference
   </button>

  </div>

 );
}

export default Preferences;