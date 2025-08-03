
# Live Polling App - Backend

## Overview
This backend powers a real-time polling application, allowing teachers to create live polls and students to respond instantly. It's built with Node.js, Express.js, and MongoDB for database storage. Socket.IO handles real-time communication between the server and clients.


## Tech Stack
- **Node.js** (Express.js for server-side logic)
- **MongoDB** (for database storage)
- **Socket.IO** (for real-time communication)

---

## Backend Setup

### Prerequisites
Make sure you have the following installed:
- Node.js (developed with 20.10.0)
- npm
- MongoDB

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ansariwajid9999/Live_Polling_Backend.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install and start the MongoDB service:
   ```bash
   mongod
   ```

4. Start the backend server:
   ```bash
   npm start
   ```

## Running the Application

1. The backend will be available at:
   ```
   http://localhost:3000
   ```

2. The frontend communicates with the backend via Socket.IO and API endpoints for poll management.
