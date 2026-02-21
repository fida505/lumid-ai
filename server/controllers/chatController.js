import ollama from '../config/ollama.js';

export const handleChat = async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({
            success: false,
            error: "Message is required"
        });
    }

    try {
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache');
        res.setHeader('Connection', 'keep-alive');

        const response = await ollama.post('/chat', {
            model: "llama3.2:1b",
            messages: [
                { role: "system", content: "You are Lumid AI, a supportive emotional wellness assistant. Be empathetic, calm, supportive, and never judgmental. Offer emotional reassurance and practical grounding suggestions." },
                { role: "user", content: message }
            ],
            stream: true
        }, {
            responseType: 'stream'
        });

        // Pipe the NDJSON stream directly from Ollama to the client
        response.data.pipe(res);
    } catch (error) {
        const errorDetail = error.response ? error.response.data : error.message;
        console.error("Ollama API Error:", errorDetail);
        
        res.status(500).json({
            success: false,
            error: "Failed to communicate with local AI service (Ollama)",
            detail: errorDetail
        });
    }
};