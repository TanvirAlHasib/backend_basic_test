const app = require('./src/app');
const connectDB = require('./src/db/db');
require('dotenv').config();
const dns = require('dns');

dns.setServers(['1.1.1.1', '8.8.8.8']);

async function startServer() {
    await connectDB();
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });
}

startServer();