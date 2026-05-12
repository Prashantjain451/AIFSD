# ✈️ TravelBook — Travel Package Booking Management System

A full-stack MERN application for managing travel package bookings.

## 🛠️ Tech Stack

| Layer     | Technology                    |
|-----------|-------------------------------|
| Frontend  | React.js, Axios, Context API  |
| Backend   | Node.js, Express.js           |
| Database  | MongoDB Atlas (Mongoose)      |
| Auth      | JWT + bcryptjs                |
| Hosting   | Render (Backend + Frontend)   |

---

## 📁 Project Structure

```
travel-booking/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema (name, email, password hashed, mobile)
│   │   └── Booking.js       # Booking schema (destination, date, travelers, package, etc.)
│   ├── routes/
│   │   ├── auth.js          # POST /api/register, POST /api/login
│   │   └── bookings.js      # CRUD for /api/bookings
│   ├── middleware/
│   │   └── auth.js          # JWT protect middleware
│   ├── server.js            # Express app entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Register.js  # Registration form
│   │   │   ├── Login.js     # Login form
│   │   │   └── Dashboard.js # Full booking management dashboard
│   │   ├── context/
│   │   │   └── AuthContext.js  # Global auth state
│   │   ├── api.js           # Axios instance with JWT interceptor
│   │   ├── App.js
│   │   └── App.css
│   └── package.json
└── README.md
```

---

## ⚙️ Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/travel-booking.git
cd travel-booking
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/travel_booking
JWT_SECRET=your_secret_key_here
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend/` folder:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

App will run at: `http://localhost:3000`

---

## 🌐 API Endpoints

### Auth Routes
| Method | Endpoint         | Description         | Auth Required |
|--------|-----------------|---------------------|---------------|
| POST   | /api/register   | Register new user   | ❌            |
| POST   | /api/login      | Login user, get JWT | ❌            |

### Booking Routes (All require Bearer Token)
| Method | Endpoint           | Description              | Auth Required |
|--------|--------------------|--------------------------|---------------|
| POST   | /api/bookings      | Create new booking       | ✅            |
| GET    | /api/bookings      | Get all user bookings    | ✅            |
| GET    | /api/bookings/:id  | Get single booking by ID | ✅            |
| PUT    | /api/bookings/:id  | Update booking           | ✅            |
| DELETE | /api/bookings/:id  | Delete booking           | ✅            |

---

## 🧪 Testing with Thunder Client / Postman

**Register:**
```json
POST http://localhost:5000/api/register
{
  "name": "Gaurav",
  "email": "gaurav@test.com",
  "password": "123456",
  "mobileNumber": "9876543210"
}
```

**Login:**
```json
POST http://localhost:5000/api/login
{
  "email": "gaurav@test.com",
  "password": "123456"
}
```
Copy the `token` from the response.

**Add Booking (use token in Authorization: Bearer <token>):**
```json
POST http://localhost:5000/api/bookings
{
  "destinationName": "Goa",
  "travelDate": "2025-12-25",
  "numberOfTravelers": 2,
  "packageType": "Gold",
  "price": 25000,
  "bookingStatus": "Pending",
  "contactAddress": "123, MG Road, Bengaluru, Karnataka"
}
```

---

## 🚀 Deployment on Render

### Backend Deployment:
1. Push code to GitHub
2. Go to [render.com](https://render.com) → New → **Web Service**
3. Connect your GitHub repo
4. Set:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm run dev`
5. Add Environment Variables: `MONGO_URI`, `JWT_SECRET`, `PORT=5000`

### Frontend Deployment:
1. Go to Render → New → **Static Site**
2. Connect same GitHub repo
3. Set:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`
4. Add Environment Variable: `VITE_API_URL=https://your-backend.onrender.com/api`

---

## 📸 Screenshots
*(Add your screenshots here after running the project)*

- Registration Form
- Login Form
- Dashboard with Booking List
- Add/Edit Booking Form
- MongoDB Atlas Collection View
- Thunder Client API Test Results
- Render Deployment Success Screen
