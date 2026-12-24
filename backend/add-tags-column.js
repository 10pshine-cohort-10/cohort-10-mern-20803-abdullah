const { promisePool } = require('./config/database');

async function addTagsColumn() {
  try {
    console.log('Adding tags column to notes table...');
    
    await promisePool.query(`
      ALTER TABLE notes 
      ADD COLUMN IF NOT EXISTS tags TEXT DEFAULT NULL
    `);
    
    console.log('✓ Tags column added successfully!');
    console.log('You can now add tags to your notes.');
    
    process.exit(0);
  } catch (error) {
    console.error('✗ Error adding tags column:', error.message);
    process.exit(1);
  }
}

addTagsColumn();
