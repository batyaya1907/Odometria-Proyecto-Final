const http = require("http");

let ruedaL = 0;
let ruedaR = 0;
let ultimoL = -1;
let ultimoR = -1;

function aleatorioSinRepetir(ultimo) {
  let n;
  do { n = Math.floor(Math.random() * 100) + 1; } while (n === ultimo);
  return n;
}

function tick() {
  const aL = aleatorioSinRepetir(ultimoL);
  const aR = aleatorioSinRepetir(ultimoR);
  ultimoL = aL;
  ultimoR = aR;

  const incL = aL < 50 ? aL % 2 !== 0 : aL % 2 === 0;
  const incR = aR < 50 ? aR % 2 !== 0 : aR % 2 === 0;

  if (incL) ruedaL += 10;
  if (incR) ruedaR += 10;

  console.log(
    `[ODOM1] L: ${String(ruedaL).padStart(5)} (ale:${String(aL).padStart(3)} ${incL ? "↑" : "-"}) | ` +
    `R: ${String(ruedaR).padStart(5)} (ale:${String(aR).padStart(3)} ${incR ? "↑" : "-"}) | ` +
    `diff: ${ruedaL - ruedaR}`
  );
}

setInterval(tick, 50);

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/odom1" || req.url === "/") {
    res.writeHead(200);
    res.end(JSON.stringify({
      servicio: "ODOM1",
      ruedaL,
      ruedaR,
      timestamp: new Date().toISOString(),
    }));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Usa /odom1" }));
  }
});

server.listen(3001, () => {
  console.log("✅ Servidor ODOM1 en http://localhost:3001/odom1");
});