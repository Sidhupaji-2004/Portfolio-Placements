import NumberCountAnimation from './../NumberCountAnimation/NumberCountAnimation';
import {
    Leetcode,
    Codechef,
    Codeforces,
} from "../../assets/svgvectors";
import "./CPCard.css";

export function CPCard({web, rating, contests, problems, link}){
    return(
        <div className="cp-card">
            <div className="website">
                {web == "LeetCode" ? (
                    <Leetcode color={"var(--themecol)"}/>
                ) : web == "CodeChef" ? (
                    <Codechef color={"var(--themecol)"}/>
                ) : (
                    <Codeforces color={"var(--themecol)"}/>
                )}
                <span>
                    <a className="cp-link" href={link} alt="" aria-label={web} target="_blank">
                        { " " + web}
                    </a>
                </span>
            </div>
            <div className="rating">
                <div>
                    <NumberCountAnimation c={"rating-big"} start={0} end={rating} duration={1.5}></NumberCountAnimation>
                </div>
                <div className="byline">
                    <span>Highest Rating</span>
                </div>
            </div>
            <div className="more-stats">
                <div className="contests">
                <div>{<NumberCountAnimation c={"rating-small"} start={0} end={contests} duration={1.5} />}</div>
                    <div className="byline">
                        <span>Contests</span>
                    </div>
                </div>
                <div className="problems">
                    <div>
                        <NumberCountAnimation c={"rating-small"} start={0} end={problems} duration={1.5} />
                    </div>
                    <div className="byline">
                        <span>Problems</span>
                    </div>
                </div>
            </div>
        </div>
    );
}