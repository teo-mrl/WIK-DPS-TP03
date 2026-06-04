import http from "http";
import os from "os"; 

const port = process.env.PING_LISTEN_PORT || 3000;

const server = http.createServer((req, res) => {
    const methodeUtilisee = req.method;
    const adresseDemandee = req.url;

    const estUnGet = (methodeUtilisee === "GET");
    const estLeBonChemin = (adresseDemandee === "/ping");

    if (estUnGet && estLeBonChemin) {
        console.log(`[${os.hostname()}] Requête /ping reçue !`);

        const lesHeadersDuClient = req.headers;
        const texteJsonAEnvoyer = JSON.stringify(lesHeadersDuClient);

        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");
        res.end(texteJsonAEnvoyer);
    } else {
        res.statusCode = 404;
        res.end();
    }
});

server.listen(port, () => {
    console.log(`Le serveur écoute sur le port ${port}`);
});