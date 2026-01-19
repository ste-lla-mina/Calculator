var http = require('http');

const sum = (a, b) => a + b;
const diff = (a, b) => a - b;
const product = (a, b) => a * b;
const quotient = (a, b) => (b === 0 ? "Error: b should not be 0." : a / b);

const server = http.createServer(function(req, res) {
    if (req.url === "/") {
        res.end("Add results beside the /");
    } 
    else if (req.url === "/results") {
        const results = {
            sum: sum(10, 5),
            diff: diff(10, 5),
            product: product(10, 5),
            quotient: quotient(10, 5)
        };
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(results));
    } 
    else {
        res.end("Invalid input.");
    }
});

server.listen(5020, () => {
    console.log("Server successfully running on http://localhost:5020");
});
