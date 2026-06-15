import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

    const [settings,setSettings] = useState([]);

    useEffect(() => {

        axios
            .get("http://localhost:2026/api/settings")
            .then((response)=>{
                setSettings(response.data);
            })
            .catch((error)=>{
                console.log(error);
            });

    },[]);

    return (

        <div className="card">

            <h2>All Settings</h2>

            <div className="settings-grid">

                {settings.map((item)=>(

                    <div
                        className="setting-card"
                        key={item.id}
                    >

                        <h3>{item.settingName}</h3>

                        <p>
                            Value:
                            {" "}
                            {item.settingValue}
                        </p>

                        <p>
                            Category:
                            {" "}
                            {item.category}
                        </p>

                        <span className="badge">
                            Active
                        </span>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Dashboard;