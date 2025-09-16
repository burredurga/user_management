// Run this once to seed the DB with sample users: node seed.js
const db = require('./database');

const users = [
  ['Alice Johnson', 'alice@example.com', '555-0101', 'admin'],
  ['Bob Kumar', 'bob@example.com', '555-0102', 'user'],
  ['Carol Singh', 'carol@example.com', '555-0103', 'user']
];

db.serialize(() => {
  const stmt = db.prepare('INSERT OR IGNORE INTO users (name, email, phone, role) VALUES (?, ?, ?, ?)');
  users.forEach(u => stmt.run(u));
  stmt.finalize(() => {
    console.log('Seeding complete.');
    db.close();
  });
});
