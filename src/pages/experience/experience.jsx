import { ExperienceCard } from "../../components/ExperienceCard/ExperienceCard";
import "./experience.css";

var codeiiest = "Conducted research on Deepfake Detection utilizing Vision Transformers (ViTs), ResNet-50, and VGG-19 at IIEST. Collaborated with a team to develop prototypes for attention map visualization, achieving 99.27% accuracy in distinguishing real vs fake images.";
var iiest = "B.Tech in Computer Science and Technology with a CGPA of 9.09 from Indian Institute of Engineering Science and Technology, Shibpur (2022-2026). Notable achievements include projects like Neural Style Transfer and a flight booking system.";
var gssoc = "Collaborated on projects focusing on open-source development during the GSSoC program, enhancing skills in Python, JavaScript, and API integrations.";
var gdsc = "Active participant in Google Developer Student Clubs, working on web development projects using React, JavaScript, and contributing to team-led technical initiatives.";
var iit_kgp = "During my machine learning internship at IIT Kharagpur, I focused on developing robust detection and attack mechanisms for cyber-physical systems. I implemented a reinforcement learning-based attacker using the PPO-Lag algorithm, which increased the stealthiness of adversarial attacks on a cruise control system by 30% through strategic hyper-parameter tuning. Alongside this, I designed and trained an LSTM-based detector that achieved a 95% detection accuracy in classifying sensor time-series as either attacked or clean on simulated datasets. My role also involved establishing CAN communication for Hardware-in-the-Loop (HIL) simulation using Jetson Orin AGX and XPack4, enabling real-time system analysis and testing with Python and shell scripts."

export default function Experience(){
    return (
        <div className="experience-section">
            <div className="heading">
                <span style={{color: "var(--themecol)"}}>My </span>
                <span>Experience</span>
            </div>
            <div className="exp-list">
                <ExperienceCard 
                    company={"IIT Kharagpur"}
                    role={"Machine Learning Intern"} 
                    daterange={"May 2025 - July 2025"}
                    loc={"Kharagpur, India"}
                    description={iit_kgp}
                />
                <ExperienceCard
                    company={"GDG-IIEST"}
                    role={"Core AI/ML Team"}
                    daterange={"Nov 2024 - Present"}
                    loc={"Shibpur"}
                    description={gdsc}
                />
                <ExperienceCard 
                    company={"CodeIIEST"}
                    role={"Web Developer"}
                    daterange={"March 2024 - Present"}
                    loc={"Shibpur"}
                    description={iiest}  
                />

                <ExperienceCard 
                    company={"IIEST, Shibpur"}
                    role={"Summer Internship"}
                    daterange={"July 2024 - August 2024"}
                    loc={"Shibpur"}
                    description={codeiiest}  
                />

                <ExperienceCard 
                    company={"Girlscript Summer of Code"}
                    role={"Open Source Contributor"}
                    daterange={"May 2023 - June 2023"}
                    loc={"Remote"}
                    description={gssoc}  
                />
            </div>
        </div>
    );
}