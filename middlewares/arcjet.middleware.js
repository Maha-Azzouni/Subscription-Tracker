import aj from '../config/arcjet.js';

const arcjetMiddleware = async (req, res, next) => {
    console.log("ARCJET MIDDLEWARE HIT"); // ← جوا هون
    try {
        const decision = await aj.protect(req, { requested: 1 });

        console.log("===================");
        console.log("CONCLUSION:", decision.conclusion);
        console.log("IS DENIED:", decision.isDenied());
        console.log("===================");

        if (decision.isDenied()) {
            if (decision.reason.isRateLimit())
                return res.status(429).json({ error: "Rate limit exceeded" });
            if (decision.reason.isBot())
                return res.status(403).json({ error: "Bots detected" });
            return res.status(403).json({ error: "Access denied" });
        }

        next();
    } catch (error) {
        console.error("Arcjet Middleware Error:", error);
        next(error);
    }
};

export default arcjetMiddleware;