import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getCourses, addToFavourites, removeFromFavourites, isFavourite } from '../api/api';
import { useAuth } from '../hooks/useAuth';
import './List.css';

function List() {
    const { user } = useAuth();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [favourites, setFavourites] = useState(new Set());
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedLevel, setSelectedLevel] = useState('All');

    useEffect(() => {
        const loadCourses = async () => {
            try {
                const data = await getCourses();
                setCourses(data);

                // Load user's favourites if logged in
                if (user) {
                    const userFavs = new Set();
                    for (const course of data) {
                        const isFav = await isFavourite(user.id, course.id);
                        if (isFav) {
                            userFavs.add(course.id);
                        }
                    }
                    setFavourites(userFavs);
                }
            } catch (error) {
                console.error('Error loading courses:', error);
            } finally {
                setLoading(false);
            }
        };

        loadCourses();
    }, [user]);

    // Filter courses based on search and level
    const filteredCourses = useMemo(() => {
        let filtered = courses;

        if (searchTerm) {
            filtered = filtered.filter(course =>
                course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (selectedLevel !== 'All') {
            filtered = filtered.filter(course => course.level === selectedLevel);
        }

        return filtered;
    }, [courses, searchTerm, selectedLevel]);

    const handleFavouriteToggle = async (courseId) => {
        if (!user) {
            alert('Please log in to add favorites');
            return;
        }

        try {
            const isFav = favourites.has(courseId);
            if (isFav) {
                await removeFromFavourites(user.id, courseId);
                setFavourites(prev => {
                    const newFavs = new Set(prev);
                    newFavs.delete(courseId);
                    return newFavs;
                });
            } else {
                await addToFavourites(user.id, courseId);
                setFavourites(prev => new Set([...prev, courseId]));
            }
        } catch (error) {
            console.error('Error toggling favourite:', error);
        }
    };

    if (loading) {
        return <div className="loading">Loading courses...</div>;
    }

    return (
        <div className="list-container">
            <h1>Programming Courses</h1>

            <div className="filters-section">
                <div className="search-container">
                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>
                <div className="filter-container">
                    <select
                        value={selectedLevel}
                        onChange={(e) => setSelectedLevel(e.target.value)}
                        className="level-filter"
                    >
                        <option value="All">All Levels</option>
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </select>
                </div>
            </div>

            <div className="courses-grid">
                {filteredCourses.map(course => (
                    <div key={course.id} className="course-card">
                        <div className="course-image-container">
                            <img
                                src={course.image || 'https://via.placeholder.com/300x200?text=Course+Image'}
                                alt={course.title}
                                className="course-image"
                                loading="lazy"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = 'https://via.placeholder.com/300x200?text=Course+Image';
                                }}
                            />
                            {user && (
                                <button
                                    className={`favourite-button ${favourites.has(course.id) ? 'active' : ''}`}
                                    onClick={() => handleFavouriteToggle(course.id)}
                                    title={favourites.has(course.id) ? 'Remove from favourites' : 'Add to favourites'}
                                >
                                    {favourites.has(course.id) ? '❤️' : '🤍'}
                                </button>
                            )}
                        </div>
                        <div className="course-content">
                            <h2>{course.title}</h2>
                            <p className="instructor">By {course.instructor}</p>
                            <p className="description">{course.description}</p>
                            <div className="course-meta">
                                <span className={`level ${course.level.toLowerCase()}`}>{course.level}</span>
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