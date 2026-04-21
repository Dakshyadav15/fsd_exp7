import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';

// In-memory store (replaces a real DB for this experiment)
const db = {
  users: [],
  posts: []
};

// Seed initial data
function seedData() {
  const hashed = bcrypt.hashSync('password123', 10);

  db.users.push(
    { id: uuidv4(), name: 'Alice Kumar', email: 'alice@example.com', password: hashed, role: 'admin', createdAt: new Date().toISOString() },
    { id: uuidv4(), name: 'Bob Sharma', email: 'bob@example.com', password: hashed, role: 'user', createdAt: new Date().toISOString() }
  );

  db.posts.push(
    { id: uuidv4(), title: 'Introduction to REST APIs', body: 'REST APIs are the backbone of modern web applications. They use HTTP methods to perform CRUD operations on resources.', userId: db.users[0].id, author: 'Alice Kumar', createdAt: new Date().toISOString() },
    { id: uuidv4(), title: 'Axios vs Fetch API', body: 'Both Axios and Fetch are used to make HTTP requests. Axios provides automatic JSON parsing, request cancellation, and interceptors out of the box.', userId: db.users[0].id, author: 'Alice Kumar', createdAt: new Date().toISOString() },
    { id: uuidv4(), title: 'JWT Authentication Explained', body: 'JSON Web Tokens are a compact way to securely transmit information between parties. They consist of a header, payload, and signature.', userId: db.users[1].id, author: 'Bob Sharma', createdAt: new Date().toISOString() },
    { id: uuidv4(), title: 'Error Handling in React', body: 'Proper error handling involves catching errors at multiple levels: network errors, HTTP status errors, and React rendering errors via Error Boundaries.', userId: db.users[1].id, author: 'Bob Sharma', createdAt: new Date().toISOString() }
  );

  if (process.env.NODE_ENV !== 'test') {
    console.log('✅ Database seeded with sample data');
  }
}

seedData();

export default db;
