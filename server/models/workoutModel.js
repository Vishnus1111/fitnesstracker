const { time } = require('console');
const mongoose = require('mongoose');
const { type } = require('os');

const workoutSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    reps: {
        type: Number,
        required: true
    },
    load: {
        type: Number,
        required: true
    },
    user_id:{
        type: String,
        required: true
    }
},{timestamps: true});      //timestamps: true? adds createdAt and updatedAt fields automatically

// Create a model from the schema
const Workout = new mongoose.model('Workout', workoutSchema);

module.exports = Workout;
