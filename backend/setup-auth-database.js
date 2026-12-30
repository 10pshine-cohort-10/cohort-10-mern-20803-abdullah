require('dotenv').config();
const mysql = require('mysql2/promise');
const logger = require('./utils/logger');

async function setupAuthDatabase() {
  let connection;
  
  try {
    // Connect to MySQL server
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306
    });

    logger.info('Connected to MySQL server');

    // Use the database
    const dbName = process.env.DB_NAME || 'notes_db';
    await connection.query(`USE ${dbName}`);
    logger.info(`Using database '${dbName}'`);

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
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
    logger.info('Table "users" created or already exists');

    // Check if user_id column exists in notes table
    const [columns] = await connection.query(`
      SELECT COLUMN_NAME 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'notes' AND COLUMN_NAME = 'user_id'
    `, [dbName]);

    if (columns.length === 0) {
      // Add user_id column to notes table
      await connection.query(`
        ALTER TABLE notes 
        ADD COLUMN user_id INT,
        ADD INDEX idx_user_id (user_id),
        ADD FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      `);
      logger.info('Added user_id column to notes table');
    } else {
      logger.info('user_id column already exists in notes table');
    }

    logger.info('✅ Authentication database setup completed successfully!');
    
  } catch (error) {
    logger.error({ error: error.message }, '❌ Authentication database setup failed');
    throw error;
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Run setup if this file is executed directly
if (require.main === module) {
  setupAuthDatabase()
    .then(() => {
      logger.info('Database setup finished');
      process.exit(0);
    })
    .catch((error) => {
      logger.error({ error: error.message }, 'Database setup error');
      process.exit(1);
    });
}

module.exports = setupAuthDatabase;
