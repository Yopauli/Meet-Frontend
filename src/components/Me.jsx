import "./styles/me.css"
import {useEffect, useState} from "react";

const user = {
    photo: "public/userImages/img.png",
    name: "Emma",
    thatMe: "Ich liebe Reisen und Kochen",
    meetMe: "Ich bin im Cafe",
}

export function Profile({children}) {
    return (
        <main className={"profile-page"}>
            {children}
        </main>
    )
}


export function Me({live, setLive, activeTimeButton, setActiveTimeButton}) {

    function handleSetLive() {
        setLive(state => !state);
    }

    return (
        <Profile>
            <ProfileTag
                user={user}
                live={live}
                activeTimeButton={activeTimeButton}
            />

            <UserStats
                live={live}
                user={user}
                activeTimeButton={activeTimeButton}
                setActiveTimeButton={setActiveTimeButton}
                timeButtonForm={
                    <TimeButtonForm
                        live={live}
                        activeTimeButton={activeTimeButton}
                        setActiveTimeButton={setActiveTimeButton}
                    />
                }
            />

            <ShareLocationButton
                user={user}
                live={live}
                setLive={handleSetLive}
                activeTimeButton={activeTimeButton}
                setActiveTimeButton={setActiveTimeButton}
            />
        </Profile>
    );
}


function Timer({activeTimeButton}) {
    const [seconds, setSeconds] = useState(30 * 60 * (activeTimeButton + 1));

    useEffect(() => {
        if (seconds <= 0) return;

        const interval = setInterval(() => {
            setSeconds(prev => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [seconds]);

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    return (
        <div>
            {hours > 0
                ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`
                : `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`
            }
        </div>
    );
}


export function ProfileTag({live, activeTimeButton, user}) {
    const [edit, setEdit] = useState(false);

    return (
        <div className={`${live ? "profile-tag active" : "profile-tag"}`}>
            <img className={"profile-picture"} src={user.photo} alt="profile picture"/>
            <p className={"user-name"}> {user.name} </p>
            {live &&
                <div>
                    <Timer activeTimeButton={activeTimeButton}/>
                    <p style={{
                        color: "green",
                        border: "1px solid green",
                        borderRadius: "50px",
                        padding: "3px 10px",
                        display: "inline-block",
                        fontSize: "12px",
                        margin: "0"
                    }}>
                        🟢 live
                    </p>
                </div>}

            {!live && <p style={{
                color: "grau",
                border: "1px solid grey",
                borderRadius: "50px",
                padding: "3px 10px",
                display: "inline-block",
                fontSize: "12px",
                margin: "0"
            }}>
                ⚪️ offline
            </p>}
        </div>
    )
}


export function UserStats({live, timeButtonForm, user}) {
    return (
        <div className={"user-stats"}>
            <label> That's me </label>
            <div className={"dynamic-box"}
                 contentEditable={!live}>
                {user.thatMe}
            </div>
            <label> Meet Me </label>
            <div className="dynamic-box" contentEditable={!live}>
                {user.meetMe}
            </div>
            {timeButtonForm}
        </div>
    )
}


function TimeButtonForm({live, activeTimeButton, setActiveTimeButton}) {
    // in Me verschoben: const [activeTimeButton, setActiveTimeButton] = useState(null);

    function handleButtonClick(i) {
        if (live) return;
        setActiveTimeButton(i);
    }

    return (
        <div>
            <p> Time </p>
            {[0, 1, 2, 3].map((i) => (
                <TimeButton
                    key={i}
                    active={activeTimeButton === i}
                    onClick={() => handleButtonClick(i)}
                    live={live}
                >
                    {(i * 30) + 30} min
                </TimeButton>
            ))}
        </div>
    );
}

function TimeButton({children, onClick, active}) {
    return (
        <button
            type="button"
            className={`time-button ${active ? 'active' : ''}`}
            onClick={onClick}
        >
            {children}
        </button>
    );
}


function ShareLocationButton({setLive, live, activeTimeButton, setActiveTimeButton}) {

    function handleClick() {
        if (activeTimeButton === null) {
            return;
        }


        if (live) {
            setActiveTimeButton(null);
        }
        setLive();
    }

    return (
        <button onClick={handleClick}> {live ? "abbrechen" : "Standort teilen"} </button>
    )
}
















