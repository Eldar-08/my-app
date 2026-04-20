import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { getFavourites, removeFromFavourites } from '../api/api';
import './Favourites.css';

function Favourites() {
    const { user } = useAuth();
    const [favourites, setFavourites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadFavourites = async () => {
            if (user) {
                try {
                    const favCourses = await getFavourites(user.id);
                    setFavourites(favCourses);
                } catch (error) {
                    console.error('Error loading favourites:', error);
                } finally {
                    setLoading(false);
                }
            }
        };

        loadFavourites();
    }, [user]);

    const handleRemoveFavourite = async (courseId) => {
        if (!user) return;

        try {
            await removeFromFavourites(user.id, courseId);
            setFavourites(prev => prev.filter(course => course.id !== courseId));
        } catch (error) {
            console.error('Error removing favourite:', error);
        }
    };

    if (!user) {
        return <div>Please log in to view your favourites.</div>;
    }

    if (loading) {
        return <div className="loading">Loading favourites...</div>;
    }

    return (
        <div className="favourites-container">
            <div className="favourites-header">
                <h1>My Favourite Courses</h1>
                <p>Courses you've saved for later</p>
            </div>

            {favourites.length > 0 ? (
                <div className="favourites-grid">
                    {favourites.map(course => (
                        <div key={course.id} className="favourite-card">
                            <div className="favourite-image-container">
                                <img src={course.image} alt={course.title} className="favourite-image" />
                                <button
                                    className="remove-favourite"
                                    onClick={() => handleRemoveFavourite(course.id)}
                                    title="Remove from favourites"
                                >
                                    ❤️
                                </button>
                            </div>
                            <div className="favourite-content">
                                <h2>{course.title}</h2>
                                <p className="favourite-instructor">By {course.instructor}</p>
                                <p className="favourite-description">{course.description}</p>
                                <div className="favourite-meta">
                                    <span className="level">{course.level}</span>
                                    <span className="duration">{course.duration}</span>
                                    <span className="price">${course.price}</span>
                                </div>
                                <Link to={`/course/${course.id}`} className="view-details">View Details</Link>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-favourites">
                    <div className="empty-content">
                        <h2>No favourite courses yet</h2>
                        <p>Start exploring courses and save your favourites for easy access later.</p>
                        <Link to="/courses" className="browse-courses">Browse Courses</Link>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Favourites;