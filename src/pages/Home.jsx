import React from "react";

function Home() {
    return (
        <div className="home-dark">

        {/* LEFT */}
        <div className="home-left">
            <h1>
            JUJUTSU <br /> <br /> KAISEN<span>.</span>
            </h1>

            <p className="role0"> 呪術廻戦 </p>

            <p className="desc">
            Dalam dunia Jujutsu memiliki kekuatan dan latar belakang yang berbeda
            Penyihir terkuat hingga pembunuh tanpa energi kutukan.
            </p>

            {/* STATS */}
            <div className="stats">
            </div>
        </div>

        {/* RIGHT */}
        <div className="home-right">
            <img src="/megumi.png" alt="megumi" />
        </div>

        </div>
    );
    }

export default Home;