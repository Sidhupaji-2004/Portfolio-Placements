import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from './../Button/Button';
import "./Header.css"


export function Header(){
    return(
        <div className="header-wrapper">
            <div className="header">
                <div className="contacts">
                    <a aria-label="github" alt="github" className="headlogo"href="https://github.com/Sidhupaji-2004">
                        <div className="social-icon">
                            <FontAwesomeIcon icon={faGithub} size="2x"/>
                        </div>
                    </a>
                    <a aria-label="mail" alt="mail" className="headLogo" href="mailto:sensiddharth093@gmail.com">
                        <div className="social-icon">
                            <FontAwesomeIcon icon={faEnvelope} size="2x"/>
                        </div>
                    </a>
                    <a aria-label="linkedin" alt="linkedin" className="headLogo" href="https://www.linkedin.com/in/siddharth-sen-511aaa24a/">
                        <div className="social-icon">
                            <FontAwesomeIcon icon={faLinkedin} size="2x"/>
                        </div>
                    </a>
                </div>
                <a 
                    aria-label="resume"
                    target="_blank"
                    href="https://drive.google.com/file/d/11ms0E2FiEDFbXmkp15wdBuyIsfXuJDVG/view?usp=sharing"
                    style={{ 'margin-top': '20px', 'margin-right': '15px'}}
                >
                    <Button text={"Resume"} />
                </a>
            </div>
        </div>
    )
}