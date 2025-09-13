const express= require('express');
const { error } = require('console');
const router = express.Router();
const authUser = require("../middleware/userMiddleware")


// Require Controllers
const {getWorkouts,getWorkout,createWorkout,editWorkout,deleteWorkout} = require('../controllers/workoutController');

router.use(authUser)


// Get entire records
router.get('/', getWorkouts);

// Get a single record by ID
router.get('/:id', getWorkout)

//Create record
router.post('/', createWorkout); 

//update record
router.patch('/:id', editWorkout);

//delete records
router.delete('/:id', deleteWorkout);

module.exports = router;
