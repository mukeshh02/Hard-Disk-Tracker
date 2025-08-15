const { db } = require('./database');
const fs = require('fs');
const path = require('path');

console.log('🗄️ Initializing Hard Disk Tracker Database...');

// Read schema file
const schemaPath = path.join(__dirname, 'schema.sql');
const schema = fs.readFileSync(schemaPath, 'utf8');

// Execute schema
db.exec(schema, (err) => {
    if (err) {
        console.error('❌ Error initializing database:', err.message);
        process.exit(1);
    } else {
        console.log('✅ Database initialized successfully!');
        console.log('📊 Tables created:');
        console.log('   - hard_disks');
        console.log('   - team_members');
        console.log('   - assignment_history');
        console.log('📁 Database file: database/hard_disk_tracker.db');
        console.log('💡 Database is ready for use (no sample data)');
        
        // Close database connection
        db.close((err) => {
            if (err) {
                console.error('❌ Error closing database:', err.message);
            } else {
                console.log('🔒 Database connection closed.');
            }
            process.exit(0);
        });
    }
});
