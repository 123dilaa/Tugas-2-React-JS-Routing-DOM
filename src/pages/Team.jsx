import React from "react";

function Team() {
    const members = [
        { name: "Suguru Geto", role: "Crowd Control", img: "/geto.jpeg" },
        { name: "Gojo Satoru", role: "Mage / God-tier", img: "/gojo.jpeg" },
        { name: "Nanami Kento", role: "Fighter / Balanced DPS", img: "/nanami.jpeg" },
        { name: "Toji Fushiguro", role: "Anti-Sorcerer", img: "/toji.jpeg" },
    ];

    return (
        <div className="team-dark">

        <div className="team-header">
            <p className="team-label"> OUR TEAM 呪術廻戦 </p>
            <h2>Meet 呪術廻戦 </h2>
            <p className="team-sub">
            Jujutsu Kaisen 呪術廻戦 ,< br />
            Para Penyihir yang Tumbang
            </p>
        </div>

        <div className="team-row">
            {members.map((member, index) => (
            <div className="team-card-dark" key={index}>
                <img src={member.img} alt={member.name} />

                <div className="overlay">
                <span className="role">{member.role}</span>
                <h4>{member.name}</h4>
                </div>
            </div>
            ))}
        </div>

        </div>
    );
}

export default Team;