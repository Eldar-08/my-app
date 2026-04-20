import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { getUserCourses, deleteCourse } from '../api/api';
import './MyItems.css';

function MyItems() {
    const { user } = useAuth();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUserCourses = async () => {
            if (user && user.role === 'instructor') {
                try {
                    const userCourses = await getUserCourses(user.id);
                    setCourses(userCourses);
                } catch (error) {
                    console.error('Error loading user courses:', error);
                } finally {
                    setLoading(false);
                }
            } else {
                setLoading(false);
            }
        };

        loadUserCourses();
    }, [user]);

    const handleDeleteCourse = async (courseId) => {
        if (window.confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
            try {
                await deleteCourse(courseId);
                setCourses(prev => prev.filter(course => course.id !== courseId));
            } catch (error) {
                console.error('Error deleting course:', error);
                alert('Error deleting course. Please try again.');
            }
        }
    };

    if (!user) {
        return <div>Please log in to view your courses.</div>;
    }

    if (user.role !== 'instructor') {
        return <div>This page is only available for instructors.</div>;
    }

    if (loading) {
        return <div className="loading">Loading your courses...</div>;
    }

    return (
        <div className="my-items-container">
            <div className="my-items-header">
                <h1>My Courses</h1>
                <p>Manage the courses you've created</p>
                <Link to="/create" className="create-new-button">Create New Course</Link>
            </div>

            {courses.length > 0 ? (
                <div className="courses-table-container">
                    <table className="courses-table">
                        <thead>
                            <tr>
                                <th>Course</th>
                                <th>Level</th>
                                <th>Duration</th>
                                <th>Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {courses.map(course => (
                                <tr key={course.id}>
                                    <td className="course-info">
                                        <img src={course.image} alt={course.title} className="course-thumbnail" />
                                        <div className="course-details">
                                            <h3>{course.title}</h3>
                                            <p>{course.description.substring(0, 100)}...</p>
                                        </div>
                                    </td>
                                    <td>{course.level}</td>
                                    <td>{course.duration}</td>
                                    <td>${course.price}</td>
                                    <td className="actions-cell">
                                        <Link to={`/course/${course.id}`} className="action-button view">
                                            View
                                        </Link>
                                        <Link to={`/edit/${course.id}`} className="action-button edit">
                                            Edit
                                        </Link>
                                        <button
                                            className="action-button delete"
                                            onClick={() => handleDeleteCourse(course.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="empty-courses">
                    <div className="empty-content">
                        <h2>You haven't created any courses yet</h2>
                        <p>Start sharing your knowledge by creating your first course.</p>
                        <Link to="/create" className="create-first-course">Create Your First Course</Link>
                    </div>
                </div>
            )}
        </div>
    );
}

export default MyItems;