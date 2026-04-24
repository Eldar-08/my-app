import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { getUserCourses, getFavourites, getUserEnrollments } from '../api/api';
import './Dashboard.css';

function Dashboard() {
    const { user } = useAuth();
    const [userCourses, setUserCourses] = useState([]);
    const [favourites, setFavourites] = useState([]);
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboardData = async () => {
            if (user) {
                try {
                    const [courses, favCourses, enrolled] = await Promise.all([
                        getUserCourses(user.id),
                        getFavourites(user.id),
                        getUserEnrollments(user.id)
                    ]);
                    setUserCourses(courses);
                    setFavourites(favCourses);
                    setEnrolledCourses(enrolled);
                } catch (error) {
                    console.error('Error loading dashboard data:', error);
                } finally {
                    setLoading(false);
                }
            }
        };

        loadDashboardData();
    }, [user]);

    if (!user) {
        return <div>Please log in to view your dashboard.</div>;
    }

    if (loading) {
        return <div className="loading">Loading dashboard...</div>;
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1>Welcome back, {user.name}!</h1>
                <p>Manage your courses and favourites</p>
            </div>

            <div className="dashboard-stats">
                <div className="stat-card">
                    <h3>{userCourses.length}</h3>
                    <p>My Courses</p>
                </div>
                <div className="stat-card">
                    <h3>{favourites.length}</h3>
                    <p>Favourite Courses</p>
                </div>
                <div className="stat-card">
                    <h3>{enrolledCourses.length}</h3>
                    <p>Enrolled Courses</p>
                </div>
                <div className="stat-card">
                    <h3>{user.role === 'instructor' ? 'Instructor' : 'Student'}</h3>
                    <p>Role</p>
                </div>
            </div>

            <div className="dashboard-actions">
                <Link to="/create" className="action-button primary">
                    Create New Course
                </Link>
                <Link to="/courses" className="action-button secondary">
                    Browse All Courses
                </Link>
                <Link to="/favourites" className="action-button secondary">
                    View Favourites
                </Link>
                <Link to="/profile" className="action-button secondary">
                    Edit Profile
                </Link>
            </div>

            {user.role === 'student' && (
                <div className="dashboard-section">
                    <div className="section-header">
                        <h2>My Enrolled Courses</h2>
                    </div>

                    {enrolledCourses.length > 0 ? (
                        <div className="courses-preview">
                            {enrolledCourses.slice(0, 3).map(course => (
                                <div key={course.id} className="course-preview-card">
                                    <img src={course.image} alt={course.title} className="course-preview-image" />
                                    <div className="course-preview-content">
                                        <h3>{course.title}</h3>
                                        <p className="course-preview-instructor">By {course.instructor}</p>
                                        <p className="course-preview-price">${course.price}</p>
                                        <div className="enrollment-progress">
                                            <span>Progress: {course.enrollment?.progress || 0}%</span>
                                        </div>
                                        <Link to={`/course/${course.id}`} className="preview-link">Continue Learning</Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>You haven't enrolled in any courses yet.</p>
                            <Link to="/courses" className="cta-link">Browse courses</Link>
                        </div>
                    )}
                </div>
            )}
            <div className="dashboard-section">
                <div className="section-header">
                    <h2>My Courses</h2>
                    <Link to="/my-items" className="view-all-link">View All</Link>
                </div>

                {userCourses.length > 0 ? (
                    <div className="courses-preview">
                        {userCourses.slice(0, 3).map(course => (
                            <div key={course.id} className="course-preview-card">
                                <img src={course.image} alt={course.title} className="course-preview-image" />
                                <div className="course-preview-content">
                                    <h3>{course.title}</h3>
                                    <p className="course-preview-price">${course.price}</p>
                                    <div className="course-preview-actions">
                                        <Link to={`/course/${course.id}`} className="preview-link">View</Link>
                                        <Link to={`/edit/${course.id}`} className="preview-link edit">Edit</Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <p>You haven't created any courses yet.</p>
                        <Link to="/create" className="cta-link">Create your first course</Link>
                    </div>
                )}
            </div>

            <div className="dashboard-section">
                <div className="section-header">
                    <h2>Favourite Courses</h2>
                    <Link to="/favourites" className="view-all-link">View All</Link>
                </div>

                {favourites.length > 0 ? (
                    <div className="courses-preview">
                        {favourites.slice(0, 3).map(course => (
                            <div key={course.id} className="course-preview-card">
                                <img src={course.image} alt={course.title} className="course-preview-image" />
                                <div className="course-preview-content">
                                    <h3>{course.title}</h3>
                                    <p className="course-preview-instructor">By {course.instructor}</p>
                                    <p className="course-preview-price">${course.price}</p>
                                    <Link to={`/course/${course.id}`} className="preview-link">View Details</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <p>You haven't added any favourites yet.</p>
                        <Link to="/courses" className="cta-link">Browse courses</Link>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;