import db from '../../db.js';

describe('Users Unit Test', () => {
  it('should have initial seeded users in the database', () => {
    expect(db.users).toBeDefined();
    expect(Array.isArray(db.users)).toBe(true);
    expect(db.users.length).toBeGreaterThanOrEqual(2);
  });

  it('should contain a user with the name "Alice Kumar"', () => {
    const alice = db.users.find(u => u.name === 'Alice Kumar');
    expect(alice).toBeDefined();
    expect(alice.email).toBe('alice@example.com');
    expect(alice.role).toBe('admin');
  });

  it('should not leak passwords out-of-the-box easily', () => {
    const alice = db.users.find(u => u.name === 'Alice Kumar');
    expect(alice.password).not.toBe('password123'); // Should be hashed
    expect(alice.password.startsWith('$2a$')).toBe(true); // bcrypt signature
  });
});
