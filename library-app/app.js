const express = require("express");
const calculateAverage = require("./services/calculateAverage.js");
const resultRoutes = require("./services/routes/bookRoutes.js.js");
const bookRoutes = require("./routes/bookRoutes");
const taskRoutes = require("./routes/taskRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();
const searches = [];
let nextId = 1;

app.use(express.json());

app.get("/searches", (req, res) => {
  res.json(searches);
});

app.get("/search", (req, res) => {
  const keyword = req.query.q;

  if (typeof keyword !== "string" || !keyword.trim()) {
    return res.status(400).json({ error: "Missing keyword" });
  }

  const pageValue = req.query.page;
  let page = 1;

  if (pageValue !== undefined) {
    if (!/^[0-9]+$/.test(pageValue)) {
      return res.status(400).json({ error: "Invalid page" });
    }

    page = Number(pageValue);

    if (!Number.isSafeInteger(page) || page <= 0) {
      return res.status(400).json({ error: "Invalid page" });
    }
  }

  res.json({ q: keyword.trim(), page: page });
});

app.post("/searches", (req, res) => {
  const keyword = req.body?.keyword;

  if (typeof keyword !== "string" || !keyword.trim()) {
    return res.status(400).json({ error: "Keyword is required" });
  }

  const search = { id: nextId++, keyword: keyword.trim() };

  searches.push(search);

  res.status(201).json(search);
});

app.get("/searches/:id", (req, res) => {
  const idValue = req.params.id;

  if (!/^[0-9]+$/.test(idValue)) {
    return res.status(400).json({ error: "Invalid id" });
  }

  const id = Number(idValue);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid id" });
  }

  const search = searches.find((item) => item.id === id);

  if (!search) {
    return res.status(404).json({ error: "Search not found" });
  }

  res.json(search);
});

app.delete("/searches/:id", (req, res) => {
  const idValue = req.params.id;

  if (!/^[0-9]+$/.test(idValue)) {
    return res.status(400).json({ error: "Invalid id" });
  }

  const id = Number(idValue);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid id" });
  }

  const index = searches.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Search not found" });
  }

  searches.splice(index, 1);

  res.status(204).end();
});

app.post("/student-result", (req, res) => {
  try {
    const average = calculateAverage(req.body?.scores ?? []);
    res.json({ average });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/students/:id", (req, res) => {
  res.json({
    id: req.params.id,
    term: req.query.term,
  });
});

app.use("/student-result", resultRoutes);
app.use("/books", bookRoutes);
app.use("/tasks", taskRoutes);
app.use("/products", productRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("API đang chạy ở port", port);
});
