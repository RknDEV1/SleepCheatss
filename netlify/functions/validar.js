exports.handler = async (event) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    try {
        const { key } = JSON.parse(event.body);

        const response = await fetch("https://sleepkeys-z9jhhbtw.manus.space/api/v1/keys/validate", {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ key })
        });

        const data = await response.json();
        console.log("RESPOSTA MANUS:", JSON.stringify(data));

        return {
            statusCode: 200,
            body: JSON.stringify(data)
        };
    } catch (error) {
        // Retorna a mensagem exata do erro pro site
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message, stack: error.stack })
        };
    }
};
