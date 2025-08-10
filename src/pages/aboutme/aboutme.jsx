import React, {useEffect, useRef} from 'react'
import * as SVG from "../../assets/svgvectors";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCss3Alt, faFigma, faGitAlt, faGithub, faHtml5, faJava, faJs, faNodeJs, faPython, faReact } from "@fortawesome/free-brands-svg-icons";
import { faC } from "@fortawesome/free-solid-svg-icons";
import "./aboutme.css";

const aboutme = () => {
  const observer = useRef(null);

  useEffect(() => {
    observer.current = new IntersectionObserver(slider, {
      threshold: 0.5,
    });

    const boxes = document.querySelectorAll(".tech");
    boxes.forEach((box) => {
      observer.current.observe(box);
    });
    return () => observer.current.disconnect();
  }, []);

  const slider = (entries) => {
    entries.forEach((entry) => {
      if(entry.isIntersecting){
        entry.target.classList.add("tech-showup");
      }
    });
  };

  return (
    <div className="about-me">
        <div className="heading">
          <span>About </span>
          <span style={{ color: "var(--themecol)" }}>Me</span>
        </div>
        <div className="about-content">
          <div className="about-desc">
            <div className="para">
              <p>
                I am currently pursuing a B.Tech in Computer Science and Technology at the Indian Institute of Engineering Science and Technology, Shibpur, with a CGPA of 9.07, and am in my final year of study. Skilled in Python, Java, JavaScript, C, and C++, I have hands-on experience with Next.js, Django, React.js, Express.js, Node.js, and PyTorch, as well as databases like MySQL, MongoDB, and Firestore. My projects and internships involve developing RL-based cyber-attack models, building scalable full-stack web applications, and integrating AI-driven solutions. I am proficient with tools such as Docker, Firebase, Linux, and Git, and have worked extensively on real-time system simulation, API integration, and performance optimization. I am seeking opportunities to apply my technical expertise, contribute to impactful projects, and learn emerging technologies in dynamic, growth-oriented environments.
              </p>
            </div>

            <div className="para">
              <p>
                I am a passionate, self taught web developer with a good frontend and backend development skills. Currently, I primarily use React as the Javascript Framework and Django as a backend python framework for my projects, however aiming to add more in my armour.
              </p>
            </div>

            <div className="para">
              <p>
                Apart from web development, I am also passionate about data structures and algorithms. Till now, I have given many contests across popular platforms. I primarily use Java for its standard libraries like the Collections framework and its performance.
              </p>
            </div>
          </div>

          <div className="tech-stack">
            <div className="heading">
              <div style={{ 'display': 'flex'}}>
                <span style={{ color: "var(--themecol)", marginRight: "15px"}}>Tech</span>
                <span>Stack</span>
              </div>
            </div>

            <div className="tech-list">
                <FontAwesomeIcon className="tech" icon={faHtml5} size="2x" />
                <FontAwesomeIcon className="tech" icon={faCss3Alt} size="2x" color={"var(--themecol)"}/>
                <FontAwesomeIcon className="tech" icon={faJs} size="2x" />
                <FontAwesomeIcon className="tech" icon={faNodeJs} size="2x" color={"var(--themecol)"}/>
                <FontAwesomeIcon className="tech" icon={faReact} size="2x" />
                <FontAwesomeIcon className="tech" icon={faPython} size="2x" color={"var(--themecol)"}/>
                <FontAwesomeIcon className="tech" icon={faC} size="2x" />
                <FontAwesomeIcon className="tech" icon={faJava} size="2x" color={"var(--themecol)"}/>
                <SVG.DBMS cls = "tech" color= {"#fff"}/>
                <SVG.SQL cls = "tech" color= {"var(--themecol)"}/>
                <FontAwesomeIcon icon={faGitAlt} className = {"tech"}size="2x" />
                <FontAwesomeIcon icon={faGithub} className = {"tech"}size="2x" color={"var(--themecol)"}/>
                <SVG.MUI cls = "tech" color= {"#fff"}/>
                <SVG.Canva cls = "tech" color= {"var(--themecol)"}/>
                <FontAwesomeIcon icon={faFigma} className = {"tech"}size="2x" />
                <SVG.Chartjs cls = "tech" color= {"#fff"}/>
              </div>
          </div>
        </div>
    </div>
  )
}

export default aboutme;