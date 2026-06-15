import "./css/style.css";

import Dashboard from "./pages/Dashboard";
import AddSetting from "./pages/AddSetting";
import Preferences from "./pages/Preferences";

function App() {

 return (

  <div className="container">

   <h1 className="title">
    Settings Management System
   </h1>

   <AddSetting />

   <Preferences />

   <Dashboard />

  </div>

 );

}

export default App;