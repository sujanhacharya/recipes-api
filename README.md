
# 🍲 Recipes API

A simple RESTful API built with Node.js and Express.js that allows you to manage recipes.
It uses a local JSON file as a database.

---

## 🚀 Features

* Get all recipes (`GET /api/recipes`)
* Add a new recipe (`POST /api/recipes`)
* Stores data in a JSON file
* CORS enabled
* Easy to extend with more features

---

## 📂 Project Structure

```
recipe-api/  
│-- data/  
│   └── recipes.json  
│-- server.js  
│-- package.json  
│-- README.md  
```

---

## ⚙️ Installation & Setup

1. Clone this repository:

   ```
   git clone https://github.com/YOUR-USERNAME/recipes-api.git
   ```

2. Navigate into the project folder:

   ```
   cd recipes-api
   ```

3. Install dependencies:

   ```
   npm install
   ```

4. Start the server:

   ```
   npm start
   ```

---

## 📡 API Endpoints

### 1. Get all recipes

```
GET /api/recipes
```

### 2. Add a new recipe

```
POST /api/recipes
Content-Type: application/json
```

**Request Body Example:**

```
{
  "title": "Pasta",
  "ingredients": ["pasta", "tomato sauce", "cheese"],
  "instructions": "Boil pasta, add sauce, sprinkle cheese.",
  "cookTime": "20 minutes",
  "difficulty": "easy"
}
```

---

## 🛠 Tech Stack

* Node.js
* Express.js
* CORS
* File System (JSON as DB)

---

## ✨ Future Improvements

* Update and delete recipes
* Connect with MongoDB
* Authentication for users

---

## 👨‍💻 Author

* Your Name
  GitHub: [https://github.com/YOUR-USERNAME](https://github.com/YOUR-USERNAME)

---


