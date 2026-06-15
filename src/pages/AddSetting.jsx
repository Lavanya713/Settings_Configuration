import { useState } from "react";
import axios from "axios";

function AddSetting() {

    const [settingName,setSettingName]=useState("");
    const [settingValue,setSettingValue]=useState("");

    const saveSetting = async() => {

        try{

            await axios.post(
                "http://localhost:8000/settings",
                {
                    settingName,
                    settingValue,
                    category:"Preferences",
                    userId:1
                }
            );

            alert("Setting Saved");

            window.location.reload();

        }catch(error){

            console.log(error);

        }
    };

    return (

        <div className="card">

            <h2>Add New Setting</h2>

            <div className="input-group">

                <input
                    type="text"
                    placeholder="Setting Name"
                    onChange={(e)=>setSettingName(e.target.value)}
                />

            </div>

            <div className="input-group">

                <input
                    type="text"
                    placeholder="Setting Value"
                    onChange={(e)=>setSettingValue(e.target.value)}
                />

            </div>

            <div className="input-group">

                <input
                    type="text"
                    placeholder="Category"
                    onChange={(e)=>setSettingValue(e.target.value)}
                />

            </div>

            <button onClick={saveSetting}>
                Save Setting
            </button>

        </div>
    );
}

export default AddSetting;