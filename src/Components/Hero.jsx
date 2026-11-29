import '../Hero.css';
import developerImage from '../Assests/Portfolio Caricature.JPG';
import React from 'react';


export default function hero() {

    const [time, setTime] = React.useState(new Date().getHours());


    React.useEffect(() => {
        const timerId = setInterval(() => {
            setTime(new Date().getHours())
        }, 60000);

        return () => {
            clearInterval(timerId);
        };

    }, []);


    const greeting =
        time < 12 ? "Good Morning" :
            time < 17 ? "Good Afternoon" :
                "Good Evening";

    return (
        <section className="hero">
            <div className="hero-inner">
                <div className="hero-content">
                    <p>{greeting}, I'm</p>
                    <h1>Sreemanth Jasti</h1>
                    <h2>Software Engineer</h2>
                </div>

                <div className="hero-image">
                    <img
                        src={developerImage}
                        alt="Software developer at his workstation"
                    />
                </div>
            </div>


        </section>
    )
}