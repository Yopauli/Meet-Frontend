import "./styles/connect.css"
import {useState} from "react";
import {ProfileTag, UserStats} from "./Me.jsx";

const liveUsers = [
    {
        photo: "public/userImages/img_1.png",
        name: "Alex",
        thatMe: "Ich liebe Reisen und Kochen",
        meetMe: "Ich bin im Cafe",
        timeLive: 23,
        id: "1"
    },
    {
        photo: "public/userImages/img_2.png",
        thatMe: "Ich spiele gerne Fussball und Schwimme",
        meetMe: "Bin unterwegs",
        timeLive: 41,
        name: "Tim",
        id: "2"
    }
]


export function Connect({live, setLive}) {
    const [selectedUser, setSelectedUser] = useState(null);

    function handelClick(user) {
        setSelectedUser(user);
    }

    return (
        <div>
            {selectedUser === null ? (liveUsers.length === 0 ? (
                <div> No Users live, go live and we will inform you, when somebody is near </div>
            ) : (
                liveUsers.map((user) => (
                    <div className="user-card" key={user.name}>
                        <img src={user.photo} alt="profile picture"/>
                        <p>{user.name}</p>
                        <p> {user.timeLive} </p>
                        <button onClick={() => handelClick(user)}> Select</button>
                    </div>
                ))
            )) : null}
            {selectedUser !== null && (
                <div>
                        <ProfileTag
                            live={true}
                            user={selectedUser}
                        />

                        <UserStats
                            live={setLive}
                            user={selectedUser}
                        />

                    <button onClick={() => setSelectedUser(null)}>
                        Close
                    </button>
                </div>

            )}
        </div>
    );
}

