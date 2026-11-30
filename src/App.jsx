import {useState} from "react";
import {Me} from "./components/Me.jsx";
import {Connect} from "./components/Connect.jsx";
import {Settings} from "./components/Settings.jsx";



import "./index.css";


export default function App() {
    const [activeTab, setActiveTab] = useState("Me");


    return (
        <>
            <main>
                {activeTab === "Me" && <Me/>}
                {activeTab === "Connect" && <Connect/>}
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

