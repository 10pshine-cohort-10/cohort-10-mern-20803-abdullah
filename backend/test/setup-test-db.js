const mysql = require('mysql2/promise');
const logger = require('../utils/logger');

async function setupTestDatabase() {
  try {
    // Connect to MySQL server (without specific database)
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || ''
    });

    logger.info('Connected to MySQL server for test setup');

    // Create test database if not exists
    await connection.query('CREATE DATABASE IF NOT EXISTS notes_db_test');
    logger.info('Test database created or already exists');

    await connection.query('USE notes_db_test');

    // Create notes table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS notes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        content TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        user_id INT,
        INDEX idx_title (title),
        INDEX idx_created_at (created_at),
        INDEX idx_user_id (user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Create users table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_email (email),
        INDEX idx_username (username)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Add foreign key if not exists
    try {
      await connection.query(`
        ALTER TABLE notes
        ADD CONSTRAINT fk_notes_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
      `);
    } catch (err) {
      // Foreign key might already exist, ignore error
      if (!err.message.includes('already exists')) {
        logger.warn({ error: err.message }, 'Foreign key setup warning');
      }
    }

    logger.info('Test database tables created successfully');

    await connection.end();
    logger.info('Test database setup complete');
  } catch (error) {
    logger.error({ error: error.message }, 'Test database setup failed');
    throw error;
  }
}

module.exports = setupTestDatabase;

// Run if called directly
if (require.main === module) {
  setupTestDatabase()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
