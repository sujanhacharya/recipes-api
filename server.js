const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const recipesFile = path.join(__dirname, "data", "recipes.json");

// GET all recipes
app.get("/api/recipes", (req, res) => {
  fs.readFile(recipesFile, "utf-8", (err, data) => {
    if (err) return res.status(500).json({ error: "Error reading recipes file" });

    try {
      const recipes = JSON.parse(data);
      res.json(recipes);
    } catch {
      res.status(500).json({ error: "Corrupted recipes file" });
    }
  });
});

// POST new recipe
app.post("/api/recipes", (req, res) => {
  const { title, ingredients, instructions, cookTime, difficulty } = req.body;

  if (!title || !ingredients || !instructions) {
    return res.status(400).json({ error: "Title, ingredients, and instructions are required" });
  }

  const newRecipe = {
    id: Date.now(),
    title,
    ingredients,
    instructions,
    cookTime: cookTime || null,
    difficulty: difficulty || "medium"
  };

  fs.readFile(recipesFile, "utf-8", (err, data) => {
    let recipes = [];
    if (!err && data) recipes = JSON.parse(data);

    recipes.push(newRecipe);

    fs.writeFile(recipesFile, JSON.stringify(recipes, null, 2), (err) => {
      if (err) return res.status(500).json({ error: "Error saving recipe" });
      res.status(201).json(newRecipe);
    });
  });
});

// Listen on port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
