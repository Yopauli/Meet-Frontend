import {useState} from "react";
import {Me} from "./components/Me.jsx";
import {Connect} from "./components/Connect.jsx";
import {Settings} from "./components/Settings.jsx";



import "./index.css";


export default function App() {
    const [activeTab, setActiveTab] = useState("Me");
    const [activeTimeButton, setActiveTimeButton] = useState(null);
    const [live, setLive] = useState(false);


    return (
        <>
            <main>
                {activeTab === "Me" &&
                    <Me live={live}
                        setLive={setLive}
                        activeTimeButton={activeTimeButton}
                        setActiveTimeButton={setActiveTimeButton}/>}
                {activeTab === "Connect" &&
                    <Connect
                        live={live}
                        setLive={setLive}
                    />}
                {activeTab === "Settings" && <Settings/>}
            </main>
            <NavigationBar onChangeTab={setActiveTab}/>
        </>
    )
}




function NavigationBar({onChangeTab}) {
    return (
        <footer>
            <nav>
                <div>
                    <button onClick={() => onChangeTab("Me")}> Profile </button>
                </div>
                <div>
                    <button onClick={() => onChangeTab("Connect")}> Connect</button>
                </div>
                <div>
                    <button onClick={() => onChangeTab("Settings")}> Settings</button>
                </div>
            </nav>
        </footer>
    )
}

