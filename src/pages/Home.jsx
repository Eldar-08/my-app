import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
    return (
        <div className="home">
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Welcome to EduPlatform</h1>
                    <p>Learn programming with our comprehensive courses</p>
                    <Link to="/courses" className="cta-button">Explore Courses</Link>
                </div>
            </section>

            <section className="features-section">
                <div className="container">
                    <h2>Why Choose EduPlatform?</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <h3>Expert Instructors</h3>
                            <p>Learn from industry professionals with years of experience.</p>
                        </div>
                        <div className="feature-card">
                            <h3>Flexible Learning</h3>
                            <p>Study at your own pace with lifetime access to course materials.</p>
                        </div>
                        <div className="feature-card">
                            <h3>Practical Projects</h3>
                            <p>Build real-world projects to apply your new skills.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;