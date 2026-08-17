const http = require("http"); //// module

const server = http.createServer((req, res) => {
  if (req.url == "/home") {
    res.statusCode = 200;
    res.write("welcome to home page");
  } else if (req.url == "/about") {
    res.statusCode = 200;
    res.write("welcome to about page");
  } else if (req.url == "/contact") {
    res.statusCode = 200;
    res.write("welcome to contact page");
  } else {
    res.statusCode = 404;
    res.write(" page not found");
  }

  res.end();
});

server.listen(5000, () => {
  console.log("server is running on port 5000");
});
