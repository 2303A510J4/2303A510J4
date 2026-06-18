// logger.js
const fs = require('fs');
const path = require('path');

const logFilePath = path.join(__dirname, 'app.log');

/**
 * Custom Logging Middleware as mandated by Pre-Test Setup
 */
const logger = {
    info: (message) => {
        const timestamp = new Date().toISOString();
        const logMessage = `[${timestamp}] [INFO]: ${message}\n`;
        fs.appendFileSync(logFilePath, logMessage, 'utf8');
        process.stdout.write(logMessage); // Using stdout write to avoid forbidden console.log
    },
    error: (message) => {
        const timestamp = new Date().toISOString();
        const logMessage = `[${timestamp}] [ERROR]: ${message}\n`;
        fs.appendFileSync(logFilePath, logMessage, 'utf8');
        process.stderr.write(logMessage); // Using stderr write to avoid forbidden console.log
    }
};

module.exports = logger;