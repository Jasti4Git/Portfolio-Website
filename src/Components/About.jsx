
import '../About.css';

const skillGroups = [
    {
        category: "Backend",
       // skills: ["Java", "Spring Boot", "Hibernate", "REST APIs", "Microservices"]
        skills: [
        {
            name: "Java",
            icon: "devicon-java-plain"
        },
        {
            name: "Spring Boot",
            icon: "devicon-spring-original"
        },
        {
            name: "Hibernate",
            icon: "devicon-hibernate-plain"
        },
        {
            name: "REST APIs",
            icon: null
        },
        {
            name: "Microservices",
            icon: null
        }
    ]
    },
    {
        category: "Frontend",
       skills: [
        {
            name: "JavaScript",
            icon: "devicon-javascript-plain"
        },
        {
            name: "React",
            icon: "devicon-react-original"
        },
        {
            name: "Angular",
            icon: "devicon-angularjs-plain"
        },
        {
            name: "HTML",
            icon: "devicon-html5-plain"
        },
        {
            name: "CSS",
            icon: "devicon-css3-plain"
        }
    ]
    },
    {
        category: "Cloud & Tools",
         skills: [
        {
            name: "AWS",
            icon: "devicon-amazonwebservices-plain-wordmark"
        },
        {
            name: "Git",
            icon: "devicon-git-plain"
        },
        {
            name: "Gradle",
            icon: "devicon-gradle-plain"
        },
        {
            name: "Jenkins",
            icon: "devicon-jenkins-line"
        },
        {
            name: "Oracle",
            icon: "devicon-oracle-original"
        }
    ]
    }
];

export default function About() {
    return (
        <section id="about" className="about">
            <div className="about-container">

                <div className="about-intro">
                    <h2>About Me</h2>

                    <p>
                        I'm a Full Stack Developer with experience
                        building and enhancing enterprise web
                        applications across multiple organizations.
                    </p>

                    <p>
                        I enjoy solving complex engineering
                        problems and improving application
                        performance, reliability, and security.
                    </p>
                </div>

                <div className="technical-arsenal">
                    <h2>Technical Arsenal</h2>

                    {skillGroups.map((group, index) => (
                        <div className="skill-group" key={index}>
                            <h3>{group.category}</h3>

                            <div className="skill-badges">
                                {group.skills.map((skill) => (
                                    <span className="skill-badge" key={skill.name}>
                                    {skill.icon && (<i className={`${skill.icon} colored`}></i>)}
                                     {skill.name}  
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
