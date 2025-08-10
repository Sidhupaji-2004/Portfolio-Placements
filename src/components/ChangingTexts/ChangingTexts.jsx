import DynamicTexts from "../DynamicTexts/DynamicTexts";
import './ChangingTexts.css';
export default function ChangingTexts(){
    return(
        <div className="wrapper">
            <div className="static-txt">I'm a</div>
            <DynamicTexts />
        </div>
    )
}
