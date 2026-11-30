import "./styles/connect.css"

const liveUsers = [
    {
        photo: "public/userImages/img_1.png",
        name: "Alex",
        age: 24,
        gender: "male",
        timeLive: "60:00"
    },
    {
        photo: "public/userImages/img_2.png",
        name: "Tim",
        age: 35,
        gender: "male",
        timeLive: "30:00"
    }
]

export function Connect() {

    return (
        <div>
            {/* Schleife / Bedingung für liveUsers */}
            {liveUsers.length === 0 ? (
                <div> No Users live, go live and we will inform you, when somebody is near </div>
            ) : (
                liveUsers.map((user) => (
                    <div className="user-card" key={user.name}>
                        <img src={user.photo} alt="profile picture"/>
                        <p>{user.name}</p>
                        <p>{user.timeLive}</p>
                        <button> Select </button>
                    </div>
                ))
            )}
        </div>
    );
}