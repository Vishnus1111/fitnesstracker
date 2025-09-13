import React from 'react'
import axios from "axios"
import { useEffect, useContext } from 'react'
import { useAuthContext } from "../../Hooks/useAuthContext"
import { Data } from "../../context/WorkoutContext"
import "./RecordStyle.css"

const Records = () => {
    const { workouts, getWorkouts, deleteWorkout, toggleUpdate } = useContext(Data)
    const {user} = useAuthContext()
    // 🔁 useEffect is used to run code (like API calls) after the component renders
    useEffect(() => {
        //if use effect is not there then it would render again&again so multiple calls makes the app slower
        if(user){
            getWorkouts();
        }  // ✅ Runs only once when the component mounts 
    }, [user,getWorkouts]);

    return (
        <div className='records'>
            {workouts && workouts.map((item) => {
                return (
                    <div className='record' key={item._id}>
                        <h1>Name of Exercise: {item.title}</h1>
                        <p>Reps: {item.reps}</p>
                        <p>Load: {item.load}</p>
                        <div className='btns'>
                            <img src={require("../../assets/update.jpg")} onClick={() => toggleUpdate(item)} alt='' />
                            <img src={require("../../assets/delete.png")} onClick={() => deleteWorkout(item._id)} alt='' />
                        </div>

                    </div>
                )
            })
            }
        </div>
    )
}

export default Records