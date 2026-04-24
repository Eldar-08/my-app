import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseById, updateCourse } from '../api/api';
import { useAuth } from '../hooks/useAuth';
import './Create.css';

function Edit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        instructor: '',
        duration: '',
        level: 'Beginner',
        price: '',
        image: ''
    });

    useEffect(() => {
        const loadCourse = async () => {
            try {
                const course = await getCourseById(id);
                if (!course) {
                    navigate('/courses');
                    return;
                }

                // Check if user owns this course
                if (course.ownerId !== user?.id) {
                    navigate('/courses');
                    return;
                }

                setFormData({
                    title: course.title,
                    description: course.description,
                    instructor: course.instructor,
                    duration: course.duration,
                    level: course.level,
                    price: course.price.toString(),
                    image: course.image
                });
            } catch (error) {
                console.error('Error loading course:', error);
                navigate('/courses');
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            loadCourse();
        }
    }, [id, user, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateCourse(id, formData);
            navigate(`/course/${id}`);
        } catch (error) {
            console.error('Error updating course:', error);
            alert('Error updating course. Please try again.');
        }
    };

    if (loading) {
        return <div className="loading">Loading course...</div>;
    }

    return (
        <div className="create-container">
            <h1>Edit Course</h1>
            <form onSubmit={handleSubmit} className="create-form">
                <div className="form-group">
                    <label htmlFor="title">Course Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="instructor">Instructor</label>
                    <input
                        type="text"
                        id="instructor"
                        name="instructor"
                        value={formData.instructor}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="duration">Duration</label>
                        <input
                            type="text"
                            id="duration"
                            name="duration"
                            value={formData.duration}
                            onChange={handleChange}
                            placeholder="e.g., 4 weeks"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="level">Level</label>
                        <select
                            id="level"
                            name="level"
                            value={formData.level}
                            onChange={handleChange}
                        >
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="price">Price ($)</label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="image">Image URL</label>
                    <input
                        type="url"
                        id="image"
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        placeholder="https://example.com/image.jpg"
                    />
                </div>

                <div className="form-actions">
                    <button type="submit" className="submit-button">Update Course</button>
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={() => navigate(`/course/${id}`)}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Edit;