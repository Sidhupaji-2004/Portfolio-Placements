import "./projects.css";
import ProjectCard from './../../components/ProjectCard/ProjectCard';
import projWeather from '../../assets/proj-weather.png';
import projTic from '../../assets/proj-tictactoe.png';
import projPortfolio from '../../assets/proj-portfolio.png';
import projGCSJ from '../../assets/proj-gcsj.png';
import prepwise from '../../assets/prepwise.png';
import projMultiAgent from '../../assets/adk-social-card.png'; // add your image here

var multi_agent = "Multi-agent system using ADK, combining persistent state management with specialized agent delegation. The system remembers user context, routes queries to domain-specific agents, and provides personalized responses for scenarios like customer service in an online course platform.";
var portfolio = "Showcased my skills and projects in a personal portfolio website built with React, demonstrating my expertise in front-end development and UI/UX design.";
var flight_app = "Developed a flight booking application using Django and React, allowing users to search for and book flights seamlessly.";
var nst = "Implemented a Neural Style Transfer application using PyTorch, enabling users to apply artistic styles to their photos.";
var cointracker = "Created a cryptocurrency tracker using React and CoinGecko API, providing real-time price updates and portfolio management.";
var codeiiest = "Contributed to the CodeIIEST website, enhancing its features and performance as a web developer.";
var Prepwise = "Developed Prepwise, an AI-powered interview preparation platform that offers personalized coaching and resources.";

function Projects(){
    return(
        <div className="projects">
            <div className="heading">
                <div className="bouncer">
                    <span style={{ color : "var(--themecol)", paddingRight: "5px"}}>My </span>
                    <span>Projects</span>
                </div>
            </div>
            <div className="project-list">
                    <ProjectCard
                        techs={["Next.js", "ShadCN", "Tailwind CSS", "Zod", "Firebase", "Javascript"]}
                        pic={prepwise}
                        heading={"Prepwise - AI Interviewer"}
                        description={Prepwise}
                        link={"https://prepwise-sooty.vercel.app/"}
                        gitlink={"https://github.com/Sidhupaji-2004/Prepwise"}
                    />
                    <ProjectCard
                        techs={["CSS", "HTML", "Javascript", "Django", "SQL", "Python", "Jinja2"]}
                        pic={projTic}
                        heading={"Book My Flight"}
                        description={flight_app}
                        link={"https://github.com/Sidhupaji-2004/Flight-Ticket-Booking-System"}
                        gitlink={"https://github.com/Sidhupaji-2004/Flight-Ticket-Booking-System"}
                    />
                    <ProjectCard
                        techs={["CNNs", "Python", "PyTorch", "Streamlit", "Google Colaboratory"]}
                        pic={projWeather}
                        heading={"Neural Style Transfer"}
                        description={nst}
                        link={"https://github.com/Sidhupaji-2004/Neural-Style-Transfer"}
                        gitlink={"https://github.com/Sidhupaji-2004/Neural-Style-Transfer"}
                    />
                    <ProjectCard
                        techs={["HTML", "CSS", "Javascript", "React.js", "API", "RapidAPI", "Vercel", "Git"]}
                        pic={projGCSJ}
                        heading={"Coin Tracker"}
                        description={cointracker} 
                        link={"https://fortuna-seven-mocha.vercel.app/"}
                        gitlink={"https://github.com/Sidhupaji-2004/Fortuna"}
                    />
                    <ProjectCard
                        techs={["CSS", "HTML", "Javascript", "React", "Vercel"]}
                        pic={projPortfolio}
                        heading={"Portfolio"}
                        description={portfolio}
                        link={"https://sidsen.netlify.app/"}
                        gitlink={"https://github.com/Sidhupaji-2004/"}
                    />

                    <ProjectCard
                        techs={["ADK", "Python", "Multi-Agent Systems", "State Management"]}
                        pic={projMultiAgent}
                        heading={"NeoAssist AI"}
                        description={multi_agent}
                        link={"https://github.com/Sidhupaji-2004/Multi-Agent-Customer-Service-System"} // update with actual link
                        gitlink={"https://github.com/Sidhupaji-2004/Multi-Agent-Customer-Service-System"} // update with actual repo link
                    />
            </div>
        </div>
    );
}

export default Projects;