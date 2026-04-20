import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCourses } from '../api/api';
import './List.css';

function List() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getCourses().then(data => {
            setCourses(data);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <div className="loading">Loading courses...</div>;
    }

    return (
        <div className="list-container">
            <h1>Programming Courses</h1>
            <div className="courses-grid">
                {courses.map(course => (
                    <div key={course.id} className="course-card">
                        <img src={course.image} alt={course.title} className="course-image" />
                        <div className="course-content">
                            <h2>{course.title}</h2>
                            <p className="instructor">By {course.instructor}</p>
                            <p className="description">{course.description}</p>
                            <div className="course-meta">
                                <span className="level">{course.level}</span>
                                <span className="duration">{course.duration}</span>
                                <span className="price">${course.price}</span>
                            </div>
                            <Link to={`/course/${course.id}`} className="view-details">View Details</Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default List;