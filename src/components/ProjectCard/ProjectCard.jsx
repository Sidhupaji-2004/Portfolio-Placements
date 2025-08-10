import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from './../Button/Button';
import "./ProjectCard.css";

export default function ProjectCard({ pic, heading, description, link, gitlink, techs}){
    return (
        <div className="project-card">
            <a className="project-link" href={link} aria-label="project-link" target="_blank" alt="">
                <div 
                    className="project-img" 
                    style={{ 
                        background : `url("${pic}")`, 
                        backgroundSize: 'contain',
                        backgroundPosition: 'center', 
                        backgroundRepeat: 'no-repeat',
                    }}></div>
            </a>
            <div className="proj-title">
                <span style={{ color: "var(--themecol)", fontSize: "1.4rem", fontWeight: "600" }}>{heading}</span>
                <a className="a" alt="" href={`${gitlink}`} target="_blank">
                    <FontAwesomeIcon className="a" icon={faGithub} size="1x" />
                </a>
            </div>
            <div className="proj-desc">
                <span>{description}</span>
            </div>
            <div className="techstack">
                {techs.map((value, index) => {
                    return (
                        <span key={index} className="code bouncer">
                            {value}
                        </span>
                    );
                })}
            </div>
        </div>
    )
}