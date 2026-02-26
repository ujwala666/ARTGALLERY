app.get("/artworks", (req, res) => {
  const data = JSON.parse(fs.readFileSync("data.json"));
  res.json(data.artworks);
});