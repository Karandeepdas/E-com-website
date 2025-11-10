# 🛒 E-Commerce Cart Application

An end-to-end **E-Commerce Cart App** built using **React**, **Node.js**, **Express**, and **MongoDB**.  
This project demonstrates CRUD operations, state management using React Context API, and seamless API communication between frontend and backend.  
The UI is styled with **Tailwind CSS** and includes notifications via **React Hot Toast**.

---
## 📸 Screenshots

<p align="center">
  <img src="./Client/src/assets/page1.png" alt="Home Page" width="45%" />
  <img src="./Client/src/assets/secpage.png" alt="Cart Page" width="45%" />
</p>

## 🚀 Tech Stack

### **Frontend**
- React.js (Vite)
- Tailwind CSS
- React Router DOM
- React Hot Toast

### **Backend**
- Node.js
- Express.js
- MongoDB (Mongoose)
- dotenv
- CORS

---

## ⚙️ Features

✅ Add items to cart  
✅ Increment / Decrement item quantity  
✅ Remove items from cart  
✅ Checkout functionality with user details  
✅ Toast notifications (success/error) using `react-hot-toast`  
✅ Dynamic subtotal, tax, and total calculation  
✅ Fallback image rendering when product image fails to load  
✅ Responsive, clean UI built with Tailwind CSS  

---

## 🏗️ Folder Structure

E-com-cart/
│
├── Client/                  # React frontend
│   ├── src/
│   │   ├── assets/          # Images & logos
│   │   ├── components/      # Reusable UI Components (Navbar, ItemCard, PayCard, etc.)
│   │   ├── Cartprovider.jsx # Context API provider for cart state
│   │   ├── main.jsx         # React entry point
│   │   └── App.jsx          # Main routing setup
│   ├── index.html           # Root HTML file for Vite
│   └── package.json         # Frontend dependencies
│
├── Server/                  # Express backend
│   ├── src/
│   │   ├── db/
│   │   │   └── config.js    # MongoDB connection setup
│   │   ├── routes/          # API routes (cartRoutes, orderRoutes, etc.)
│   │   ├── controllers/     # Controller logic for routes
│   │   └── server.js        # Express app entry point
│   ├── .env.example         # Example environment file
│   └── package.json         # Backend dependencies
│
└── README.md                # Project documentation


## ⚙️ Installation & Setup

Follow these steps to run the project locally 👇

1️⃣ **Clone the repository**
--------------------------------------------------
git clone https://github.com/your-username/ecom-cart.git
cd ecom-cart


2️⃣ **Setup environment variables**
--------------------------------------------------
Create a `.env` file inside the `Server` folder and add:
PORT=3000
MONGO_URL=your_mongodb_connection_string

Replace `your_mongodb_connection_string` with your actual MongoDB connection URI.


3️⃣ **Install & run backend**
--------------------------------------------------
cd Server
npm install
npm start

Backend runs on: http://localhost:3000


4️⃣ **Install & run frontend**
--------------------------------------------------
cd ../Client
npm install
npm run dev

Frontend runs on: http://localhost:5173


