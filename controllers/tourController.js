const mongoose = require("mongoose");
const Tour = require("../models/Tour");

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const createTour = async (req, res) => {
  try {
    const { title, location, price, description } = req.body;

    if (!title || !location || price === undefined || !description) {
      return res.status(400).json({
        message: "Please provide title, location, price, and description",
      });
    }

    const tour = await Tour.create({
      title,
      location,
      price,
      description,
    });

    res.status(201).json(tour);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const getTours = async (req, res) => {
  try {
    const tours = await Tour.find().sort({ createdAt: -1 });
    res.status(200).json(tours);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const updateTour = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "Invalid tour id",
      });
    }

    const tour = await Tour.findById(id);

    if (!tour) {
      return res.status(404).json({
        message: "Tour not found",
      });
    }

    const { title, location, price, description } = req.body;

    if (title !== undefined) tour.title = title;
    if (location !== undefined) tour.location = location;
    if (price !== undefined) tour.price = price;
    if (description !== undefined) tour.description = description;

    const updatedTour = await tour.save();
    res.status(200).json(updatedTour);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const deleteTour = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "Invalid tour id",
      });
    }

    const tour = await Tour.findById(id);

    if (!tour) {
      return res.status(404).json({
        message: "Tour not found",
      });
    }

    await tour.deleteOne();

    res.status(200).json({
      message: "Tour deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = {
  createTour,
  getTours,
  updateTour,
  deleteTour,
};
