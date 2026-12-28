const mongoose = require("mongoose");

const setSchema = new mongoose.Schema({
  setNumber: { type: Number, required: true },
  weight: { type: mongoose.Schema.Types.Mixed, default: "" },
  reps: { type: mongoose.Schema.Types.Mixed, default: "" },
  isCompleted: { type: Boolean, default: false },
  previousStr: { type: String, default: "-" },
  duration: { type: Number, min: 0 },
  distance: { type: Number, min: 0 },
  pace: { type: Number, min: 0 },
  calories: { type: Number, min: 0 },
  floors: { type: Number, min: 0 },
  laps: { type: Number, min: 0 },
  skips: { type: Number, min: 0 },
  holdDuration: { type: Number, min: 0 },
});

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  muscleGroups: [{ type: String }],
  sets: [setSchema],
  type: {
    type: String,
    enum: ["strength", "cardio", "bodyweight", "flexibility"],
    default: "strength",
  },
  trackedFields: [{ type: String }],
});

const workoutSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: { type: String, required: true },
    date: { type: String, required: true },
    volumeKg: { type: Number, default: 0 },
    durationMinutes: { type: Number, default: 0 },
    exercises: [exerciseSchema],
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Workout", workoutSchema);
