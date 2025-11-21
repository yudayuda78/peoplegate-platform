import http from "http";
import dotenv from "dotenv";

dotenv.config();

const port = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  res.end("Hello, PeopleGate!");
});

server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
