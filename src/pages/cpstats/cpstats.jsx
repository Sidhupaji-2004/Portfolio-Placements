import { CPCard } from './../../components/CPCard/CPCard';
import "./cpstats.css";
function CPStats(){
    return(
        <div className="cp-stat">
            <div className="heading">
                <span style={{ color : "var(--themecol)" }}>DSA </span>
                <span>Stats</span>
            </div>
            <div className="cpcard-list">
                <CPCard web={"LeetCode"} rating={1530} contests={32} problems={941} link={"https://leetcode.com/u/Rohit-Sharma-45/"}/>
                <CPCard web={"CodeChef"} rating={1367} contests={7} problems={38} link={"https://www.codechef.com/users/master_sid2026"}/>
                <CPCard web={"CodeForces"} rating={940} contests={7} problems={31} link={"https://codeforces.com/profile/Siddyboi_332"}/>
            </div>
        </div>
    );
}

export default CPStats;