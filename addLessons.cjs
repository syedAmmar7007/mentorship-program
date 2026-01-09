const firebaseConfig = {
  apiKey: "AIzaSyDYRRvxdrJD2byOhamBtEy5lmmsq08ij3M",
  authDomain: "mvp-project-aff97.firebaseapp.com",
  projectId: "mvp-project-aff97",
  storageBucket: "mvp-project-aff97.firebasestorage.app",
  messagingSenderId: "1044139969798",
  appId: "1:1044139969798:web:e15e884841b8c7ea462287",
  measurementId: "G-0KERF4LEW2",
};

const admin = require("firebase-admin");

const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

const lessons = [
  {
    dayNumber: 1,
    title: "Day 1 – Introduction",
    content: "Today we will Learn HTML how HTML works.",
  },
  {
    dayNumber: 2,
    title: "Day 2 – Consistency",
    content: "Consistency is the key to success.",
  },
  {
    dayNumber: 3,
    title: "Day 3 – Practice",
    content: "Practice daily to improve your skills.",
  },
  {
    dayNumber: 4,
    title: "Day 4 – CSS Basics",
    content: "Learn styling, colors, and layouts with CSS.",
  },
  {
    dayNumber: 5,
    title: "Day 5 – Advanced CSS",
    content: "Dive into flexbox, grid, and responsive design.",
  },
  {
    dayNumber: 6,
    title: "Day 6 – JavaScript Introduction",
    content: "Learn variables, data types, and functions in JS.",
  },
  {
    dayNumber: 7,
    title: "Day 7 – DOM Manipulation",
    content: "Learn to interact with the page using JavaScript.",
  },
  {
    dayNumber: 8,
    title: "Day 8 – Events and Listeners",
    content: "Handle user actions and events efficiently.",
  },
  {
    dayNumber: 9,
    title: "Day 9 – Arrays & Loops",
    content: "Master array operations and loop constructs.",
  },
  {
    dayNumber: 10,
    title: "Day 10 – Functions Deep Dive",
    content: "Learn advanced functions, parameters, and return values.",
  },
  {
    dayNumber: 11,
    title: "Day 11 – Objects in JS",
    content: "Understand objects, key-value pairs, and methods.",
  },
  {
    dayNumber: 12,
    title: "Day 12 – ES6 Features",
    content: "Learn let/const, arrow functions, template literals, and more.",
  },
  {
    dayNumber: 13,
    title: "Day 13 – React Basics",
    content: "Understand components, JSX, and state in React.",
  },
  {
    dayNumber: 14,
    title: "Day 14 – Props & State",
    content: "Learn how to pass data and manage component state.",
  },
  {
    dayNumber: 15,
    title: "Day 15 – Lifecycle & Effects",
    content: "Use useEffect and understand component lifecycles.",
  },
  {
    dayNumber: 16,
    title: "Day 16 – Conditional Rendering",
    content: "Render content dynamically based on state or props.",
  },
  {
    dayNumber: 17,
    title: "Day 17 – Lists & Keys",
    content: "Render lists efficiently and understand the importance of keys.",
  },
  {
    dayNumber: 18,
    title: "Day 18 – Forms & Validation",
    content: "Build forms and validate user input in React.",
  },
  {
    dayNumber: 19,
    title: "Day 19 – Hooks Advanced",
    content: "Learn custom hooks and advanced use of React hooks.",
  },
  {
    dayNumber: 20,
    title: "Day 20 – Project Setup",
    content: "Prepare your final project structure and workflow.",
  },
  {
    dayNumber: 21,
    title: "Day 21 – Final Project",
    content: "Complete and submit your final project.",
  },
];

const addLessons = async () => {
  try {
    for (const lesson of lessons) {
      await db.collection("lessons").add(lesson);
      console.log(`Added Day ${lesson.dayNumber}`);
    }
    console.log("All lessons added");
    process.exit();
  } catch (err) {
    console.error("Error:", err);
  }
};

addLessons();
