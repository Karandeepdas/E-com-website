# 🛒 E-Commerce Cart Application

An end-to-end **E-Commerce Cart App** built using **React**, **Node.js**, **Express**, and **MongoDB**.  
This project demonstrates CRUD operations, state management using React Context API, and seamless API communication between frontend and backend.  
The UI is styled with **Tailwind CSS** and includes notifications via **React Hot Toast**.

---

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

E-com cart/
│
├── Client/ # React frontend
│ ├── src/
│ │ ├── assets/ # Images & logos
│ │ ├── components/ # UI Components (Navbar, ItemCard, PayCard, etc.)
│ │ ├── Cartprovider.jsx # Context API provider for cart state
│ │ ├── main.jsx # Entry point
│ │ └── App.jsx # Main routes setup
│ └── package.json
│
├── Server/ # Express backend
│ ├── src/
│ │ ├── db/config.js # MongoDB connection setup
│ │ ├── routes/ # Routes (cartRoutes, orderRoutes)
│ │ ├── controllers/ # Controller logic for each route
│ │ └── server.js # Express app entry point
│ └── package.json
│
└── README.md
## Installation and set Up
--git clone https://github.com/your-username/ecom-cart.git
--cd ecom-cart
## Create an .env file and put following
--PORT=3000
--MONGO_URL=your_mongodb_connection_string
--cd Server
--npm install
--npm start

--cd ../Client
--npm install
--npm run dev

