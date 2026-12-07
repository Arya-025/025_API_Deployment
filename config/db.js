const db = require('../models');

async function connectDatabase() {
    try {
        await db.sequelize.authenticate();
        console.log('Database connected successfully');

        await db.sequelize.sync({ alter: true });
        console.log('Database synchronized');

    } catch (err) {
        console.error(' Database connection failed:', err.message);
        // Dilempar ke middleware di index.js (process.exit tidak cocok di Vercel/serverless)
        throw err;
    }
}

module.exports = connectDatabase;
