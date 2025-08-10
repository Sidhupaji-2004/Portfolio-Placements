import './homepage.css';
import ScrollVelocity from "../../components/ScrollText/ScrollVelocity";

function HomePage(){
    return (
        <div className="home-page">
            <div className="hello">
                <div className="hi-text">
                    <span className="hi">Hi ,</span>
                    <span>{" "}</span>
                    <span className="I">I'm </span>
                    <span className="siddharth">Siddharth</span>
                </div>
                <div className="paragraph-text">
                    <p> I’m Siddharth Sen, a final-year Computer Science undergrad at IIEST, Shibpur (CGPA: 9.07) who loves turning ideas into real-world tech. I’ve built everything from AI-powered attack detection systems to scalable full-stack web apps and real-time simulations. My toolkit includes Python, Java, JavaScript, C, C++, plus frameworks like Next.js, Django, React.js, Node.js, and PyTorch — and I’m always learning something new. When I’m not coding, I’m exploring the latest in AI, performance optimization, or just tinkering with cool projects.</p>
                </div>
            </div>
            <ScrollVelocity
                texts={[
                    'Siddharth Sen | BTech in CSE (CGPA: 9.07) | IIEST Shibpur (NIT) |',
                    'Full Stack Dev | Node.js | Express.js | React.js | Next.js |',
                    'GenAI Based Fullstack Dev |',
                    'React.js | Typescript | Javascript | Tailwind CSS | ShadCN | MySQL | MongoDB | Firebase | Appwrite |',
                    'Next.js | Django | Figma | Gemini | ChatGPT | Google ADK |',
                    'Java | C++ | Python |'
                ]}
                velocity={40}
                className="custom-scroll-text"
            />


        </div>
    )
}

export default HomePage;