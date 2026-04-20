// Mock API for programming courses
export const courses = [
    {
        id: 1,
        title: "Introduction to JavaScript",
        description: "Learn the basics of JavaScript programming language.",
        instructor: "John Doe",
        duration: "4 weeks",
        level: "Beginner",
        price: 99,
        image: "https://via.placeholder.com/300x200?text=JS+Course",
        ownerId: 1
    },
    {
        id: 2,
        title: "Python for Data Science",
        description: "Master Python programming for data analysis and machine learning.",
        instructor: "Jane Smith",
        duration: "6 weeks",
        level: "Intermediate",
        price: 149,
        image: "https://via.placeholder.com/300x200?text=Python+Course",
        ownerId: 2
    },
    {
        id: 3,
        title: "React.js Fundamentals",
        description: "Build modern web applications with React.",
        instructor: "Bob Johnson",
        duration: "5 weeks",
        level: "Intermediate",
        price: 129,
        image: "https://via.placeholder.com/300x200?text=React+Course",
        ownerId: 1
    },
    {
        id: 4,
        title: "Advanced JavaScript",
        description: "Deep dive into advanced JavaScript concepts.",
        instructor: "Alice Brown",
        duration: "8 weeks",
        level: "Advanced",
        price: 199,
        image: "https://via.placeholder.com/300x200?text=Advanced+JS",
        ownerId: 2
    },
    {
        id: 5,
        title: "Full Stack Web Development",
        description: "Learn to build complete web applications from front to back.",
        instructor: "Charlie Wilson",
        duration: "12 weeks",
        level: "Intermediate",
        price: 299,
        image: "https://via.placeholder.com/300x200?text=Full+Stack",
        ownerId: 1
    }
];

// Mock users data
export const users = [
    {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
        role: "instructor",
        avatar: "https://via.placeholder.com/100?text=JD"
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        password: "password123",
        role: "instructor",
        avatar: "https://via.placeholder.com/100?text=JS"
    },
    {
        id: 3,
        name: "Student User",
        email: "student@example.com",
        password: "password123",
        role: "student",
        avatar: "https://via.placeholder.com/100?text=SU",
        favourites: [1, 3, 5]
    }
];

// Mock favourites/saved courses
export const favourites = [
    { userId: 3, courseId: 1 },
    { userId: 3, courseId: 3 },
    { userId: 3, courseId: 5 }
];

// Simulate API functions
export const getCourses = () => {
    return Promise.resolve(courses);
};

export const getCourseById = (id) => {
    const course = courses.find(c => c.id === parseInt(id));
    return Promise.resolve(course);
};

export const addCourse = (newCourse, userId) => {
    const course = {
        ...newCourse,
        id: courses.length + 1,
        ownerId: userId,
        price: parseFloat(newCourse.price)
    };
    courses.push(course);
    return Promise.resolve(course);
};

export const updateCourse = (id, updatedCourse) => {
    const index = courses.findIndex(c => c.id === parseInt(id));
    if (index !== -1) {
        courses[index] = { ...courses[index], ...updatedCourse, price: parseFloat(updatedCourse.price) };
        return Promise.resolve(courses[index]);
    }
    return Promise.reject(new Error('Course not found'));
};

export const deleteCourse = (id) => {
    const index = courses.findIndex(c => c.id === parseInt(id));
    if (index !== -1) {
        const deletedCourse = courses.splice(index, 1)[0];
        return Promise.resolve(deletedCourse);
    }
    return Promise.reject(new Error('Course not found'));
};

export const loginUser = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        const { password: _, ...userWithoutPassword } = user;
        return Promise.resolve(userWithoutPassword);
    }
    return Promise.reject(new Error('Invalid credentials'));
};

export const registerUser = (userData) => {
    const newUser = {
        ...userData,
        id: users.length + 1,
        role: 'student',
        avatar: `https://via.placeholder.com/100?text=${userData.name.split(' ').map(n => n[0]).join('')}`,
        favourites: []
    };
    users.push(newUser);
    const { password: _, ...userWithoutPassword } = newUser;
    return Promise.resolve(userWithoutPassword);
};

export const getUserById = (id) => {
    const user = users.find(u => u.id === parseInt(id));
    if (user) {
        const { password: _, ...userWithoutPassword } = user;
        return Promise.resolve(userWithoutPassword);
    }
    return Promise.reject(new Error('User not found'));
};

export const getUserCourses = (userId) => {
    const userCourses = courses.filter(c => c.ownerId === parseInt(userId));
    return Promise.resolve(userCourses);
};

export const getFavourites = (userId) => {
    const userFavourites = favourites.filter(f => f.userId === parseInt(userId));
    const favouriteCourses = userFavourites.map(f => courses.find(c => c.id === f.courseId)).filter(Boolean);
    return Promise.resolve(favouriteCourses);
};

export const addToFavourites = (userId, courseId) => {
    const existing = favourites.find(f => f.userId === parseInt(userId) && f.courseId === parseInt(courseId));
    if (!existing) {
        favourites.push({ userId: parseInt(userId), courseId: parseInt(courseId) });
    }
    return Promise.resolve();
};

export const removeFromFavourites = (userId, courseId) => {
    const index = favourites.findIndex(f => f.userId === parseInt(userId) && f.courseId === parseInt(courseId));
    if (index !== -1) {
        favourites.splice(index, 1);
    }
    return Promise.resolve();
};

export const isFavourite = (userId, courseId) => {
    return favourites.some(f => f.userId === parseInt(userId) && f.courseId === parseInt(courseId));
};