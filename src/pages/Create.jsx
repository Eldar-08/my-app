import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addCourse } from '../api/api';
import { useAuth } from '../hooks/useAuth';
import './Create.css';

function Create() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        instructor: user?.name || '',
        duration: '',
        level: 'Beginner',
        price: '',
        image: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }

        if (user.role !== 'instructor') {
            alert('Only instructors can create courses.');
            return;
        }

        try {
            await addCourse(formData, user.id);
            navigate('/my-items');
        } catch (error) {
            console.error('Error adding course:', error);
            alert('Error creating course. Please try again.');
        }
    };

    if (!user) {
        return <div>Please log in to create a course.</div>;
    }

    if (user.role !== 'instructor') {
        return <div>Only instructors can create courses.</div>;
    }

    return (
        <div className="create-container">
            <h1>Create New Course</h1>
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

                <button type="submit" className="submit-button">Create Course</button>
            </form>
        </div>
    );
}

export default Create;