const Workout = require('../models/workoutModel');

// Get all workouts
const getWorkouts = async (req, res) => {
    const user_id = req.user._id
    try {
        const workoutData = await Workout.find({user_id}).sort({ createdAt: -1 }); // Sort by createdAt in descending order
        res.status(200).json(workoutData);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

//get a single workout by ID
const getWorkout = async (req, res) => {
    try {
        const id = req.params.id;
        const workout = await Workout.findById({ _id: id });
        res.status(200).json(workout);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

//creating records
const createWorkout = async (req, res) => {
    const {title,reps,load} = req.body
    const user_id = req.user._id            // ✅ Get user ID from auth middleware (not sent by client for security)
    try {
        const newworkout = new Workout({title,reps,load,user_id});
        const workout = await newworkout.save();
        res.status(200).json(workout);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

//updating records
const editWorkout = async (req, res) => {
    try {
        const id = req.params.id;
        const workoutData = await Workout.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json(workoutData);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

//deleting records
const deleteWorkout = async (req,res)=>{
    try{
        const id = req.params.id;
        const workoutData = await Workout.findByIdAndDelete(id);
        res.status(200).json({ workoutData, message: 'Workout deleted successfully' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

module.exports = {
    getWorkouts,
    getWorkout,
    createWorkout,
    editWorkout,
    deleteWorkout
};
// This code defines the workout controller for handling workout-related operations such as fetching, creating, and updating workouts in a MongoDB database using Mongoose. It includes error handling to return appropriate responses in case of failures.