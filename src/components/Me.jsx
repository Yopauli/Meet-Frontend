import "./styles/me.css"
import {useState} from "react";

const user = {
    photo: "public/userImages/img.png",
    name: "Emma",
    age: 23,
    gender: "female",
    interests: ["cooking", "tennis", "golf"],
    description: "Ich bin Emma, 28 und studiere Medien und Kommunikationswissenschaften",
    timeLive: "45:00"

}

export function Me() {
    return (
        <form className={"profile-page"}>
            <ProfileTag />
            <UserStats />
            <ShareLocationButton />

        </form>
    )
}

function ProfileTag(){
    return (
        <div className={"profile-tag"}>
            <img className={"profile-picture"} src={user.photo} alt="profile picture"/>
            <p className={"user-name"}> {user.name} </p>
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
            <div>
                ️bearbeiten
            </div>
        </div>
    )
}

function UserStats(){
    return (
        <div className={"user-stats"}>
            <label> That's me </label>
            <div className={"dynamic-box"}
                 contentEditable="true">
                // Platzhalter Erzähl was über dich...
            </div>
            <label> Meet Me </label>
            <div className="dynamic-box" contentEditable="true">
                // Platzhalter: z.B. Ich sitze im Park
            </div>
            <p> Time </p>
            <TimeButtonForm/>
        </div>
    )
}

function TimeButtonForm() {
    const [activeTimeButton, setActiveTimeButton] = useState(null);

    function handleButtonClick(i) {
        setActiveTimeButton(i);
    }

    return (
        <div>
            {[0, 1, 2, 3].map((i) => (
                <TimeButton
                    key={i}
                    active={activeTimeButton === i}
                    onClick={() => handleButtonClick(i)}
                >
                    {(i * 30) + 30} min
                </TimeButton>
            ))}
        </div>
    );
}

function TimeButton({ children, onClick, active }) {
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


    function ShareLocationButton (){
    return (
        <button> Live Standort </button>
    )
}