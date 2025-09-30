import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "https://www.thecocktaildb.com/api/json/v1/1/random.php";

// static files from "public" dir
app.use(express.static("public"));

// use EJS as view engine
app.set("view engine", "ejs");

// render page
app.get("/", (req, res) => {
  res.render("index", { cocktail: null });
});

// handle conctail request 
app.get("/get-cocktail", async (req, res) => {
  try 
  {
    const result = await axios.get(API_URL);
    const cocktailData = result.data.drinks[0];
    res.render("index", { cocktail: cocktailData });
  } 
  catch (error) 
  {
    console.error("Failed to make request:", error.message);
    res.render("index", 
      {
      cocktail: null,
      error: "Failed to fetch a cocktail. Please try again.",
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
