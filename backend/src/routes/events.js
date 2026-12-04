import { Router } from "express";
import { events } from "../data/events.js";

const router = Router();

router.get("/:id", (req, res) => {
    console.log("Router got id:", req.params.id)
    const eventId = req.params.id
    const event = events.find((e) => e.id === eventId && e.status !== "draft");

    if (!event) {
        return res.status(404).json({ error: "Not Found", message: `No event with id ${eventId}`});
    }

    res.json({ event });
});

router.get("/", (req, res) => {
    const category = req.query.category;
    const free = req.query.free;
    let result = events.filter((e) => e.status !== "draft");

    if (category) {
        result = result.filter((e) => e.category.toLowerCase() === category.toLowerCase());
    }

    if (free === "true") {
        result = result.filter((e) => e.is_free);
    } else if (free === "false") {
        result = result.filter((e) => !e.is_free);
    }

    res.json({ events: result, count: result.length });

});


export default router; 
