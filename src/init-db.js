import {initializeDatabase,db} from './db.js';await initializeDatabase();console.log('Database initialized');db.close();
