import { createContext, useState } from "react"
import axios from "axios"
import { useAuthContext } from "../Hooks/useAuthContext"
export const Data = createContext()

const WorkoutContext = ({ children }) => {
    //GET REQUEST 
    //state for getting data
    const { user } = useAuthContext()
    const [workouts, setWorkouts] = useState(null);

    //Get request function
    const getWorkouts = async () => {
        const response = await axios.get('http://localhost:4000/api/Workouts', {
            headers: {
                "Authorization": `bearer ${user.token}`
            }
        });
        const data = response.data

        setWorkouts(data)

    }

    //post request state
    const [form, setForm] = useState({
        title: "",
        reps: "",
        load: ""
    })

    //delete workout
    const deleteWorkout = async (_id) => {
        const response = await axios.delete(`http://localhost:4000/api/Workouts/${_id}`,{
            headers:{
                Authorization: `Bearer ${user.token}`,
            }
        })
        getWorkouts();
    }



    //update request state
    const [updateForm, setUpdateForm] = useState({
        _id: null,
        title: "",
        reps: "",
        load: "",
    })
    const toggleUpdate = (item) => {
        setUpdateForm({
            _id: item._id,
            title: item.title,
            reps: item.reps,
            load: item.load
        })
    }

    return (
        <>
            <Data.Provider value={{ workouts, setWorkouts, form, setForm, getWorkouts, deleteWorkout, toggleUpdate, updateForm, setUpdateForm }}>
                {
                    children  //this means ur passing app component as children
                }
            </Data.Provider>
        </>
    )
}

export default WorkoutContext