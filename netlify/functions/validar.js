exports.handler = async (event) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    try {
        const { key } = JSON.parse(event.body);

        // Chama a API do Manus pelo servidor do Netlify
        const response = await fetch("https://sleepkeys-z9jhhbtw.manus.space/api/v1/keys/validate", {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ key })
        });

        const data = await response.json();

        // Retorna a resposta do Manus pro teu site
        return {
            statusCode: 200,
            body: JSON.stringify(data)
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Erro interno no servidor" })
        };
    }
};
