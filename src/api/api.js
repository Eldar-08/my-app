// Mock API for programming courses
export const courses = [
    {
        id: 1,
        title: "Introduction to JavaScript",
        description: "Learn the basics of JavaScript programming language, including variables, functions, loops, and DOM manipulation. This comprehensive course covers everything you need to start building interactive web applications.",
        instructor: "John Doe",
        duration: "4 weeks",
        level: "Beginner",
        price: 99,
        image: "https://via.placeholder.com/300x200?text=JS+Course",
        ownerId: 1,
        syllabus: [
            "Week 1: Variables, Data Types, and Basic Operations",
            "Week 2: Functions and Control Structures",
            "Week 3: Arrays, Objects, and DOM Manipulation",
            "Week 4: Events, Forms, and Project Work"
        ],
        learningObjectives: [
            "Understand JavaScript fundamentals and syntax",
            "Work with variables, data types, and operators",
            "Create and use functions effectively",
            "Manipulate the DOM to create interactive web pages",
            "Handle user events and form submissions"
        ],
        prerequisites: "Basic HTML and CSS knowledge recommended",
        enrolledStudents: 1250
    },
    {
        id: 2,
        title: "Python for Data Science",
        description: "Master Python programming for data analysis and machine learning. Learn to work with NumPy, Pandas, Matplotlib, and build predictive models using scikit-learn.",
        instructor: "Jane Smith",
        duration: "6 weeks",
        level: "Intermediate",
        price: 149,
        image: "https://via.placeholder.com/300x200?text=Python+Course",
        ownerId: 2,
        syllabus: [
            "Week 1: Python Basics and Data Structures",
            "Week 2: NumPy for Numerical Computing",
            "Week 3: Pandas for Data Manipulation",
            "Week 4: Data Visualization with Matplotlib",
            "Week 5: Introduction to Machine Learning",
            "Week 6: Building ML Models with scikit-learn"
        ],
        learningObjectives: [
            "Write efficient Python code for data analysis",
            "Use NumPy for numerical computations",
            "Manipulate and analyze data with Pandas",
            "Create compelling data visualizations",
            "Build and evaluate machine learning models"
        ],
        prerequisites: "Basic programming knowledge",
        enrolledStudents: 890
    },
    {
        id: 3,
        title: "React.js Fundamentals",
        description: "Build modern web applications with React. Learn component-based architecture, state management, hooks, and how to create responsive user interfaces.",
        instructor: "Bob Johnson",
        duration: "5 weeks",
        level: "Intermediate",
        price: 129,
        image: "https://via.placeholder.com/300x200?text=React+Course",
        ownerId: 1,
        syllabus: [
            "Week 1: React Basics and JSX",
            "Week 2: Components and Props",
            "Week 3: State Management and Hooks",
            "Week 4: Forms and User Input",
            "Week 5: Routing and Advanced Concepts"
        ],
        learningObjectives: [
            "Understand React's component-based architecture",
            "Manage state and props effectively",
            "Use React Hooks for modern development",
            "Handle forms and user interactions",
            "Implement routing in React applications"
        ],
        prerequisites: "JavaScript fundamentals, HTML, CSS",
        enrolledStudents: 2100
    },
    {
        id: 4,
        title: "Advanced JavaScript",
        description: "Deep dive into advanced JavaScript concepts including closures, prototypes, asynchronous programming, ES6+ features, and design patterns.",
        instructor: "Alice Brown",
        duration: "8 weeks",
        level: "Advanced",
        price: 199,
        image: "https://via.placeholder.com/300x200?text=Advanced+JS",
        ownerId: 2,
        syllabus: [
            "Week 1: Advanced Functions and Closures",
            "Week 2: Prototypes and Inheritance",
            "Week 3: Asynchronous JavaScript",
            "Week 4: ES6+ Features",
            "Week 5: Design Patterns",
            "Week 6: Testing and Debugging",
            "Week 7: Performance Optimization",
            "Week 8: Advanced Project Development"
        ],
        learningObjectives: [
            "Master advanced JavaScript concepts",
            "Understand asynchronous programming patterns",
            "Apply modern ES6+ features effectively",
            "Implement common design patterns",
            "Optimize JavaScript performance"
        ],
        prerequisites: "Solid JavaScript fundamentals",
        enrolledStudents: 675
    },
    {
        id: 5,
        title: "Full Stack Web Development",
        description: "Learn to build complete web applications from front to back. Master HTML, CSS, JavaScript, Node.js, Express, MongoDB, and deployment strategies.",
        instructor: "Charlie Wilson",
        duration: "12 weeks",
        level: "Intermediate",
        price: 299,
        image: "https://via.placeholder.com/300x200?text=Full+Stack",
        ownerId: 1,
        syllabus: [
            "Weeks 1-2: HTML, CSS, and JavaScript Fundamentals",
            "Weeks 3-4: Frontend Frameworks (React)",
            "Weeks 5-6: Backend Development with Node.js",
            "Weeks 7-8: Database Design and MongoDB",
            "Weeks 9-10: API Development and Authentication",
            "Weeks 11-12: Deployment and Advanced Topics"
        ],
        learningObjectives: [
            "Build responsive frontend interfaces",
            "Create robust backend APIs",
            "Design and implement databases",
            "Implement user authentication and security",
            "Deploy applications to production"
        ],
        prerequisites: "Basic programming knowledge",
        enrolledStudents: 1450
    },
    {
        id: 6,
        title: "Node.js Backend Development",
        description: "Master server-side JavaScript with Node.js. Learn to build scalable APIs, work with databases, implement authentication, and deploy applications.",
        instructor: "Diana Prince",
        duration: "7 weeks",
        level: "Intermediate",
        price: 179,
        image: "https://via.placeholder.com/300x200?text=Node.js+Course",
        ownerId: 2,
        syllabus: [
            "Week 1: Node.js Fundamentals",
            "Week 2: Express.js Framework",
            "Week 3: Database Integration",
            "Week 4: Authentication and Security",
            "Week 5: API Design and Testing",
            "Week 6: Performance and Scaling",
            "Week 7: Deployment and Monitoring"
        ],
        learningObjectives: [
            "Build RESTful APIs with Node.js",
            "Implement user authentication",
            "Work with databases effectively",
            "Write tests for backend applications",
            "Deploy and monitor Node.js applications"
        ],
        prerequisites: "JavaScript fundamentals",
        enrolledStudents: 920
    },
    {
        id: 7,
        title: "UI/UX Design Principles",
        description: "Learn the fundamentals of user interface and user experience design. Master design thinking, prototyping, and creating intuitive user experiences.",
        instructor: "Eve Garcia",
        duration: "6 weeks",
        level: "Beginner",
        price: 119,
        image: "https://via.placeholder.com/300x200?text=UI+UX+Course",
        ownerId: 1,
        syllabus: [
            "Week 1: Design Thinking and User Research",
            "Week 2: Information Architecture",
            "Week 3: Visual Design Principles",
            "Week 4: Prototyping and Wireframing",
            "Week 5: Usability Testing",
            "Week 6: Design Systems and Tools"
        ],
        learningObjectives: [
            "Apply design thinking to solve problems",
            "Create effective information architecture",
            "Design visually appealing interfaces",
            "Build interactive prototypes",
            "Conduct user testing and iterate designs"
        ],
        prerequisites: "None",
        enrolledStudents: 1580
    },
    {
        id: 8,
        title: "DevOps and CI/CD",
        description: "Learn modern DevOps practices including continuous integration, continuous deployment, containerization with Docker, and cloud deployment.",
        instructor: "Frank Miller",
        duration: "8 weeks",
        level: "Advanced",
        price: 249,
        image: "https://via.placeholder.com/300x200?text=DevOps+Course",
        ownerId: 2,
        syllabus: [
            "Week 1: Introduction to DevOps",
            "Week 2: Version Control and Git",
            "Week 3: Continuous Integration",
            "Week 4: Containerization with Docker",
            "Week 5: Orchestration with Kubernetes",
            "Week 6: Cloud Platforms (AWS/Azure)",
            "Week 7: Monitoring and Logging",
            "Week 8: Security and Best Practices"
        ],
        learningObjectives: [
            "Implement CI/CD pipelines",
            "Containerize applications with Docker",
            "Deploy to cloud platforms",
            "Monitor application performance",
            "Apply DevOps security practices"
        ],
        prerequisites: "Programming experience, Linux basics",
        enrolledStudents: 540
    }
];

// Mock users data
const defaultUsers = [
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

// Load users from localStorage or use defaults
const loadUsersFromStorage = () => {
    try {
        const stored = localStorage.getItem('users');
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (error) {
        console.error('Error loading users from storage:', error);
    }
    return [...defaultUsers];
};

// Save users to localStorage
const saveUsersToStorage = (users) => {
    try {
        localStorage.setItem('users', JSON.stringify(users));
    } catch (error) {
        console.error('Error saving users to storage:', error);
    }
};

export const users = loadUsersFromStorage();

// Mock favourites/saved courses
const defaultFavourites = [
    { userId: 3, courseId: 1 },
    { userId: 3, courseId: 3 },
    { userId: 3, courseId: 5 }
];

// Load favourites from localStorage or use defaults
const loadFavouritesFromStorage = () => {
    try {
        const stored = localStorage.getItem('favourites');
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (error) {
        console.error('Error loading favourites from storage:', error);
    }
    return [...defaultFavourites];
};

// Save favourites to localStorage
const saveFavouritesToStorage = (favourites) => {
    try {
        localStorage.setItem('favourites', JSON.stringify(favourites));
    } catch (error) {
        console.error('Error saving favourites to storage:', error);
    }
};

export const favourites = loadFavouritesFromStorage();

// Mock enrollments
const defaultEnrollments = [
    { userId: 3, courseId: 1, enrolledAt: '2024-01-15', progress: 75 },
    { userId: 3, courseId: 3, enrolledAt: '2024-02-01', progress: 50 }
];

// Load enrollments from localStorage or use defaults
const loadEnrollmentsFromStorage = () => {
    try {
        const stored = localStorage.getItem('enrollments');
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (error) {
        console.error('Error loading enrollments from storage:', error);
    }
    return [...defaultEnrollments];
};

// Save enrollments to localStorage
const saveEnrollmentsToStorage = (enrollments) => {
    try {
        localStorage.setItem('enrollments', JSON.stringify(enrollments));
    } catch (error) {
        console.error('Error saving enrollments to storage:', error);
    }
};

export const enrollments = loadEnrollmentsFromStorage();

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
    saveUsersToStorage(users);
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
        saveFavouritesToStorage(favourites);
    }
    return Promise.resolve();
};

export const removeFromFavourites = (userId, courseId) => {
    const index = favourites.findIndex(f => f.userId === parseInt(userId) && f.courseId === parseInt(courseId));
    if (index !== -1) {
        favourites.splice(index, 1);
        saveFavouritesToStorage(favourites);
    }
    return Promise.resolve();
};

export const isFavourite = (userId, courseId) => {
    return favourites.some(f => f.userId === parseInt(userId) && f.courseId === parseInt(courseId));
};

export const enrollInCourse = (userId, courseId) => {
    const existing = enrollments.find(e => e.userId === parseInt(userId) && e.courseId === parseInt(courseId));
    if (!existing) {
        enrollments.push({
            userId: parseInt(userId),
            courseId: parseInt(courseId),
            enrolledAt: new Date().toISOString().split('T')[0],
            progress: 0
        });
        saveEnrollmentsToStorage(enrollments);
    }
    return Promise.resolve();
};

export const unenrollFromCourse = (userId, courseId) => {
    const index = enrollments.findIndex(e => e.userId === parseInt(userId) && e.courseId === parseInt(courseId));
    if (index !== -1) {
        enrollments.splice(index, 1);
        saveEnrollmentsToStorage(enrollments);
    }
    return Promise.resolve();
};

export const isEnrolled = (userId, courseId) => {
    return enrollments.some(e => e.userId === parseInt(userId) && e.courseId === parseInt(courseId));
};

export const getUserEnrollments = (userId) => {
    const userEnrollments = enrollments.filter(e => e.userId === parseInt(userId));
    const enrolledCourses = userEnrollments.map(e => {
        const course = courses.find(c => c.id === e.courseId);
        return { ...course, enrollment: e };
    }).filter(Boolean);
    return Promise.resolve(enrolledCourses);
};