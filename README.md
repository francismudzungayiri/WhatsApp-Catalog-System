# WhatsApp-Catalog-System
A lightweight product catalog platform for businesses that sell through WhatsApp. Many small retailers, especially electronics shops, manage sales through chat where products are shared manually and information gets buried in conversations. This system organizes products into a simple catalog customers can browse and inquire about via WhatsApp.



# WhatsApp Catalog System

![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![Express](https://img.shields.io/badge/Express-API-lightgrey)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green)
![React](https://img.shields.io/badge/React-Frontend-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

A **WhatsApp-first product catalog platform** that helps retailers organize products and convert WhatsApp conversations into structured product inquiries.

Built for markets where **WhatsApp is the primary sales channel**, this system allows businesses to manage products through a dashboard and share a **single catalog link** with customers.

Customers browse products, view details, and instantly send an inquiry via WhatsApp with a pre-filled message.

---

# Product Overview

Many retailers sell primarily through **WhatsApp conversations** instead of traditional e-commerce websites. This leads to:

* repetitive product inquiries
* manual product sharing
* lost product images in chats
* inconsistent pricing communication
* slow response cycles

The **WhatsApp Catalog System** solves this by providing a **structured product catalog layer on top of WhatsApp selling**.

Instead of sending products one by one, the seller sends a **single catalog link**.

Customers browse products and initiate conversations through WhatsApp with structured inquiry messages.

---

# Core Features

## Admin Dashboard

Retailers manage their product catalog through an admin interface.

Features:

* Create products
* Edit product details
* Delete products
* Upload product images
* Organize products into categories
* Manage pricing and product descriptions

---

## Public Catalog

Customers access a public catalog page where they can:

* Browse all products
* Filter by category
* View product images and pricing
* View detailed product pages

---

## WhatsApp Inquiry Integration

Every product contains an **“Inquire on WhatsApp”** button.

Clicking the button opens WhatsApp with a **pre-filled inquiry message**.

Example message:

```
Hello, I’m interested in the Samsung Galaxy A54 listed in your catalog. Is it still available?
```

This keeps conversations structured and reduces repetitive questions.

---

# Screens

### Catalog Page

Customers browse all available products in a structured catalog.

### Product Detail Page

Detailed view including image, price, description, and WhatsApp inquiry button.

### Admin Dashboard

Simple interface for managing products and categories.

*(Screenshots can be added in the `/screenshots` folder)*

---

# Tech Stack

**Frontend**

* React / Next.js
* Tailwind CSS

**Backend**

* Node.js
* Express.js

**Database**

* MongoDB
* Mongoose ODM

**Media Storage**

* Cloudinary or AWS S3

**Messaging**

* WhatsApp Deep Linking API

---

# System Architecture

```
Client (React / Next.js)
        |
        | REST API
        |
Backend (Node.js + Express)
        |
        | ODM
        |
MongoDB Database
        |
        | Image Storage
        |
Cloudinary / S3
```

---

# API Routes

## Product Routes

| Method | Endpoint          | Description       |
| ------ | ----------------- | ----------------- |
| GET    | /api/products     | Get all products  |
| GET    | /api/products/:id | Get product by ID |
| POST   | /api/products     | Create product    |
| PUT    | /api/products/:id | Update product    |
| DELETE | /api/products/:id | Delete product    |

---

## Category Routes

| Method | Endpoint            | Description        |
| ------ | ------------------- | ------------------ |
| GET    | /api/categories     | Get all categories |
| POST   | /api/categories     | Create category    |
| DELETE | /api/categories/:id | Delete category    |

---

# Project Structure

```
whatsapp-catalog-system
│
├── client
│   ├── components
│   ├── pages
│   ├── services
│   └── styles
│
├── server
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   └── config
│
├── screenshots
├── docs
└── README.md
```

---

# Local Development Setup

### 1. Clone the repository

```
git clone https://github.com/yourusername/whatsapp-catalog-system.git
cd whatsapp-catalog-system
```

### 2. Install dependencies

Backend:

```
cd server
npm install
```

Frontend:

```
cd client
npm install
```

---

### 3. Configure environment variables

Create a `.env` file inside `/server`.

```
PORT=5000
MONGO_URI=your_mongodb_connection
CLOUDINARY_API_KEY=your_key
CLOUDINARY_SECRET=your_secret
WHATSAPP_NUMBER=your_business_number
```

---

### 4. Run the application

Start backend:

```
npm run dev
```

Start frontend:

```
npm run dev
```

---

# Roadmap

Future improvements:

* Inventory tracking
* Multi-store support
* Order request system
* Analytics dashboard
* Payment integrations
* WhatsApp Business API automation
* SaaS multi-tenant architecture

---

# Use Case

Example workflow for an electronics retailer:

1. Shop owner uploads products into the dashboard.
2. System generates a public catalog.
3. Seller shares the catalog link in WhatsApp.
4. Customers browse products.
5. Customers send structured inquiries through WhatsApp.

Result:

* faster conversations
* improved product discovery
* higher WhatsApp conversion rates

---

# License

MIT License

---

# Author

Built by **TechCatalyzer** — a web development company focused on building digital infrastructure for e-commerce retailers.
