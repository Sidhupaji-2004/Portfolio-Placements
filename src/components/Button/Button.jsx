import "./Button.css";
export function Button({text}){
    return(
        <button className="button">
            <span className="text">{text}</span>
        </button>
    );
}