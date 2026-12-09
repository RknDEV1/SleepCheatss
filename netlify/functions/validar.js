exports.handler = async (event) => {
    console.log("METODO:", event.httpMethod);
    console.log("BODY RECEBIDO:", event.body);

    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    try {
        // Se o body vier vazio, barra antes de dar parse
        if (!event.body) {
            return { statusCode: 400, body: JSON.stringify({ error: "Body vazio" }) };
        }

        const { key } = JSON.parse(event.body);
        // ... resto do código ...
