import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import "./contact.css";

function Contact(){
    return(
        <div className="contact">
            <div className="bigheading">
                <span className="bouncer">Contact</span>
            </div>

            <div className="social-icons">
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
            <div className="desc">
                <div className="bouncer">
                    <span>
                        Feel free to reach out for any collaboration, opportunities or just for a cup of coffee ! I'm always eager to connect and explore new ventures.
                    </span>
                </div>
            </div>
        </div>
    );
}

export default Contact;