require('dotenv').config();
const mysql = require('mysql2/promise');
const logger = require('./utils/logger');

async function setupDatabase() {
  let connection;
  
  try {
    // Connect to MySQL server (without database)
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306
    });

    logger.info('Connected to MySQL server');

    // Create database if it doesn't exist
    const dbName = process.env.DB_NAME || 'notes_db';
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
    logger.info(`Database '${dbName}' created or already exists`);

    // Use the database
    await connection.query(`USE ${dbName}`);

    // Create notes table if it doesn't exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS notes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        content TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_created_at (created_at),
        INDEX idx_title (title)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
    logger.info('Table "notes" created or already exists');

    // Insert sample data if table is empty
    const [rows] = await connection.query('SELECT COUNT(*) as count FROM notes');
    if (rows[0].count === 0) {
      await connection.query(`
        INSERT INTO notes (title, content) VALUES
        ('Welcome to ScribeFlow', 'This is your first note. Start creating amazing content!'),
        ('Getting Started', 'Click the "+" button to create a new note. You can edit or delete this note anytime.'),
        ('Tips & Tricks', 'Use the search feature to quickly find your notes. You can search by title or content.')
      `);
      logger.info('Sample notes inserted');
    }

    logger.info('✅ Database setup completed successfully!');
    
  } catch (error) {
    logger.error({ error: error.message }, '❌ Database setup failed');
    throw error;
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Run setup if this file is executed directly
if (require.main === module) {
  setupDatabase()
    .then(() => {
      logger.info('Database setup finished');
      process.exit(0);
    })
    .catch((error) => {
      logger.error({ error: error.message }, 'Database setup error');
      process.exit(1);
    });
}

module.exports = setupDatabase;
