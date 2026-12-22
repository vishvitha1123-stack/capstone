const express = require("express");
const Resource = require("../models/Resource");
const { protect } = require("../middleware/auth");

const router = express.Router();

function validateResource(body) {
  const errors = [];
  const title = String(body.title || "").trim();
  const description = String(body.description || "").trim();
  const category = String(body.category || "");
  const contactNumber = String(body.contactNumber || "").trim();
  const websiteLink = String(body.websiteLink || "").trim();

  if (!title) errors.push("Title is required.");
  if (!["Rights", "Scheme", "Helpline", "Organization"].includes(category)) {
    errors.push("Choose a valid category.");
  }
  if (description.length < 20) errors.push("Description must contain at least 20 characters.");
  if (contactNumber && !/^[0-9+\-\s()]{3,20}$/.test(contactNumber)) {
    errors.push("Enter a valid contact number.");
  }
  if (websiteLink) {
    try {
      const url = new URL(websiteLink);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error("Invalid protocol");
    } catch {
      errors.push("Website must be a valid http:// or https:// link.");
    }
  }
  return errors;
}

router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== "All") {
      filter.category = req.query.category;
    }
    if (req.query.search) {
      const term = String(req.query.search).trim();
      filter.$or = [
        { title: { $regex: term, $options: "i" } },
        { description: { $regex: term, $options: "i" } }
      ];
    }

    const resources = await Resource.find(filter).sort({ createdAt: -1 });
    res.json({ count: resources.length, data: resources });
  } catch (error) {
    res.status(500).json({ message: "Unable to load resources." });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: "Resource not found." });
    res.json(resource);
  } catch (error) {
    res.status(400).json({ message: "Invalid resource ID." });
  }
});

router.post("/", protect, async (req, res) => {
  const errors = validateResource(req.body);
  if (errors.length) return res.status(400).json({ message: errors.join(" ") });

  try {
    const resource = await Resource.create({
      title: req.body.title,
      category: req.body.category,
      description: req.body.description,
      contactNumber: req.body.contactNumber || "",
      websiteLink: req.body.websiteLink || ""
    });
    res.status(201).json(resource);
  } catch (error) {
    res.status(500).json({ message: "Unable to create resource." });
  }
});

router.put("/:id", protect, async (req, res) => {
  const errors = validateResource(req.body);
  if (errors.length) return res.status(400).json({ message: errors.join(" ") });

  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        category: req.body.category,
        description: req.body.description,
        contactNumber: req.body.contactNumber || "",
        websiteLink: req.body.websiteLink || ""
      },
      { new: true, runValidators: true }
    );
    if (!resource) return res.status(404).json({ message: "Resource not found." });
    res.json(resource);
  } catch (error) {
    res.status(400).json({ message: "Unable to update resource." });
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) return res.status(404).json({ message: "Resource not found." });
    res.json({ message: "Resource deleted successfully." });
  } catch (error) {
    res.status(400).json({ message: "Unable to delete resource." });
  }
});

module.exports = router;
