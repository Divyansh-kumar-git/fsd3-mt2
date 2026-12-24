import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

export const createEvent = async (req, res) => {
  try {
    const { title, description, category, venue, eventDate, maxParticipants } = req.body;
    if (!title || !description || !category || !venue || !eventDate || !maxParticipants) {
      return res.status(400).json({ message: "All event fields are required." });
    }

    const event = await Event.create({
      title, description, category, venue, eventDate, maxParticipants
    });
    res.status(201).json({ message: "Event added successfully", event });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getEvents = async (req, res) => {
  try {
    const filter = {};
    if (req.query.search) {
      filter.title = { $regex: req.query.search, $options: "i" };
    }
    const events = await Event.find(filter).sort({ eventDate: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found." });

    await Registration.deleteMany({ eventId: event._id });
    await event.deleteOne();
    res.json({ message: "Event and its registrations deleted successfully." });
  } catch (error) {
    res.status(400).json({ message: "Invalid event ID or request." });
  }
};
