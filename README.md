# 🍔 Food Delivery Clone

A full-stack food delivery web application built using the **MERN Stack**. Users can browse food items, add them to their cart, register an account, place orders, and make payments using Stripe. The application also includes a separate admin panel for managing food items and orders.

## ✨ Features

### 👤 User Features

- Responsive food ordering interface
- Browse food items by category
- User registration and login
- JWT-based authentication
- Add and remove items from the cart
- Persistent shopping cart
- Place food orders
- Stripe payment integration
- View order history
- Order payment verification

### 🛠️ Admin Features

- Separate admin dashboard
- Add new food items
- Upload food images
- View food item listings
- Remove food items
- View customer orders
- Update order status

## 🚀 Tech Stack

### Frontend

- React.js
- Vite
- JavaScript
- CSS3
- React Router DOM
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt
- Multer
- Stripe API

### Admin Panel

- React.js
- Vite
- React Router DOM
- Axios
- React Toastify

## 📂 Project Structure

```text
food-delivery-clone/
│
├── frontend/              # Customer website
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── backend/               # Backend REST API
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── admin/
│   └── vite-project/      # Admin dashboard
│       ├── public/
│       ├── src/
│       ├── package.json
│       └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ankitmeenamp/food-delivery-clone.git
cd food-delivery-clone
```

### 2. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
```

Start the backend server:

```bash
npm run server
```

Backend runs on:

```text
http://localhost:4000
```

### 3. Setup the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal, typically:

```text
http://localhost:5173
```

### 4. Setup the Admin Panel

Open another terminal:

```bash
cd admin/vite-project
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## 🔌 API Endpoints

### Food APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/food/list` | Get all food items |
| POST | `/api/food/add` | Add a food item |
| POST | `/api/food/remove` | Remove a food item |

### User APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/user/register` | Register a user |
| POST | `/api/user/login` | Login a user |

### Cart APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/cart/add` | Add item to cart |
| POST | `/api/cart/remove` | Remove item from cart |
| POST | `/api/cart/get` | Get user cart |

### Order APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/order/place` | Place an order |
| POST | `/api/order/verify` | Verify payment |
| POST | `/api/order/userorders` | Get user orders |
| GET | `/api/order/list` | Get all orders |
| POST | `/api/order/status` | Update order status |

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT authentication |
| `STRIPE_SECRET_KEY` | Stripe secret API key |

**Note:** Never upload your `.env` file or secret API keys to GitHub.

## 💳 Payment Integration

This project uses **Stripe** for online payments. For development and testing, use Stripe test API keys and test cards.

## 📸 Screenshots

Project screenshots can be added here:

- Home Page
- Food Menu
- Shopping Cart
- Login and Registration
- Checkout Page
- Admin Dashboard
- Order Management

## 🔮 Future Improvements

- Real-time order tracking
- Online delivery tracking
- Restaurant management
- Coupon and discount system
- Customer reviews and ratings
- Email notifications
- Admin role-based authentication
- Deployment to cloud platforms

## 👨‍💻 Author

**Ankit Meena**

GitHub: [@ankitmeenamp](https://github.com/ankitmeenamp)

Repository: [Food Delivery Clone](https://github.com/ankitmeenamp/food-delivery-clone)

---

⭐ If you like this project, consider giving it a star on GitHub!
