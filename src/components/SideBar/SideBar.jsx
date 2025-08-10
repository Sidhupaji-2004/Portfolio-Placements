import { faFaceSmile, faPalette, faTrophy, faUserSecret } from "@fortawesome/free-solid-svg-icons";
import { faAddressBook } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import S from "../../assets/s.webp";
import './SideBar.css';
function SideBar({f1, f2, f3, f4, f5, activate}){
    return(
        <div className="side-bar">
            <div className="S">
                <img src={S} alt="S" style={{
                    width: "50px", 
                    height: "35px"
                }}/>
            </div>
            <div className="side-bar-btn" aria-label="about">
                <FontAwesomeIcon className={"sidebar-icon i1" + (activate == 's1' ? "activate" : "")} icon={faFaceSmile}/>
            </div>
            <div className="side-bar-btn" aria-label="projects">
                <FontAwesomeIcon className={"sidebar-icon i2" + (activate == 's2' ? "activate" : "")} icon={faPalette}/>
            </div>
            <div className="side-bar-btn" aria-label="experience">
                <FontAwesomeIcon className={"sidebar-icon i3" + (activate == 's3' ? "activate" : "")} icon={faTrophy}/>
            </div>
            <div className="side-bar-btn" aria-label="competitive-programming">
                <FontAwesomeIcon className={"sidebar-icon i4" + (activate == 's4' ? "activate" : "")} icon={faUserSecret}/>
            </div>
            <div className="side-bar-btn" aria-label="contact">
                <FontAwesomeIcon className={"sidebar-icon i5" + (activate == 's5' ? "activate" : "")} icon={faAddressBook}/>
            </div>
        </div>
    )
}

export default SideBar;