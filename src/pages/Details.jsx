import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getCourseById, deleteCourse, addToFavourites, removeFromFavourites, isFavourite, enrollInCourse, unenrollFromCourse, isEnrolled } from '../api/api';
import { useAuth } from '../hooks/useAuth';
import './Details.css';

function Details() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isFav, setIsFav] = useState(false);
    const [isEnrolledState, setIsEnrolledState] = useState(false);

    useEffect(() => {
        const loadCourse = async () => {
            try {
                const courseData = await getCourseById(id);
                setCourse(courseData);

                if (user) {
                    const favourite = await isFavourite(user.id, id);
                    setIsFav(favourite);

                    const enrolled = await isEnrolled(user.id, id);
                    setIsEnrolledState(enrolled);
                }
            } catch (error) {
                console.error('Error loading course:', error);
            } finally {
                setLoading(false);
            }
        };

        loadCourse();
    }, [id, user]);

    const handleFavouriteToggle = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            if (isFav) {
                await removeFromFavourites(user.id, id);
                setIsFav(false);
            } else {
                await addToFavourites(user.id, id);
                setIsFav(true);
            }
        } catch (error) {
            console.error('Error toggling favourite:', error);
        }
    };

    const handleEnrollToggle = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            if (isEnrolledState) {
                await unenrollFromCourse(user.id, id);
                setIsEnrolledState(false);
            } else {
                await enrollInCourse(user.id, id);
                setIsEnrolledState(true);
                alert('Successfully enrolled in the course!');
            }
        } catch (error) {
            console.error('Error toggling enrollment:', error);
            alert('Error updating enrollment. Please try again.');
        }
    };

    const handleDeleteCourse = async () => {
        if (window.confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
            try {
                await deleteCourse(id);
                navigate('/courses');
            } catch (error) {
                console.error('Error deleting course:', error);
                alert('Error deleting course. Please try again.');
            }
        }
    };

    if (loading) {
        return <div className="loading">Loading course details...</div>;
    }

    if (!course) {
        return <div className="error">Course not found</div>;
    }

    const isOwner = user && course.ownerId === user.id;

    return (
        <div className="details-container">
            <div className="course-header">
                <img src={course.image} alt={course.title} className="course-detail-image" />
                <div className="course-info">
                    <div className="course-title-section">
                        <h1>{course.title}</h1>
                        {user && (
                            <button
                                className={`favourite-button ${isFav ? 'active' : ''}`}
                                onClick={handleFavouriteToggle}
                                title={isFav ? 'Remove from favourites' : 'Add to favourites'}
                            >
                                {isFav ? '❤️' : '🤍'}
                            </button>
                        )}
                    </div>
                    <p className="instructor">Instructor: {course.instructor}</p>
                    <div className="course-meta">
                        <span className="level">Level: {course.level}</span>
                        <span className="duration">Duration: {course.duration}</span>
                        <span className="price">Price: ${course.price}</span>
                    </div>
                    <div className="course-actions">
                        {isOwner ? (
                            <div className="owner-actions">
                                <Link to={`/edit/${course.id}`} className="edit-button">Edit Course</Link>
                                <button className="delete-button" onClick={handleDeleteCourse}>Delete Course</button>
                            </div>
                        ) : (
                            <button
                                className={`enroll-button ${isEnrolledState ? 'enrolled' : ''}`}
                                onClick={handleEnrollToggle}
                            >
                                {isEnrolledState ? 'Enrolled ✓' : 'Enroll Now'}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="course-description">
                <h2>Course Description</h2>
                <p>{course.description}</p>
                {course.prerequisites && (
                    <div className="prerequisites">
                        <h3>Prerequisites</h3>
                        <p>{course.prerequisites}</p>
                    </div>
                )}
                {course.enrolledStudents && (
                    <div className="enrollment-info">
                        <p><strong>{course.enrolledStudents.toLocaleString()}</strong> students enrolled</p>
                    </div>
                )}
            </div>

            <div className="course-content">
                <h2>What You'll Learn</h2>
                {course.learningObjectives ? (
                    <ul>
                        {course.learningObjectives.map((objective, index) => (
                            <li key={index}>{objective}</li>
                        ))}
                    </ul>
                ) : (
                    <ul>
                        <li>Fundamental concepts of {course.title.split(' ')[1] || 'programming'}</li>
                        <li>Hands-on projects and exercises</li>
                        <li>Best practices and industry standards</li>
                        <li>Real-world applications</li>
                    </ul>
                )}
            </div>

            {course.syllabus && (
                <div className="course-syllabus">
                    <h2>Course Syllabus</h2>
                    <ul>
                        {course.syllabus.map((week, index) => (
                            <li key={index}>{week}</li>
                        ))}
                    </ul>
                </div>
            )}

            <Link to="/courses" className="back-link">← Back to Courses</Link>
        </div >
    );
}

export default Details;