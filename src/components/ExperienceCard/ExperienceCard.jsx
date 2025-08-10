import "./ExperienceCard.css";
export function ExperienceCard({ company, role, daterange, loc, description }){
    return(
        <div className="experience">
            <div className="left">
                <div className="comprole">
                    <div className="company">{company}</div>
                    <div className="role">{role}</div>
                </div>
                <div className="dateloc">
                    <div className="dates">{daterange}</div>
                    <div className="location">{loc}</div>
                </div>
            </div>
            <div className="desc">
                <span>{description}</span>
            </div>
        </div>
    );
}