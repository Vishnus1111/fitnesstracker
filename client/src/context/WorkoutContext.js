import { createContext, useState } from "react"
import axios from "axios"
import { useAuthContext } from "../Hooks/useAuthContext"
import { useLogout } from "../Hooks/useLogout"
export const Data = createContext()

const WorkoutContext = ({ children }) => {
    //GET REQUEST 
    //state for getting data
    const { user } = useAuthContext()
    const { logout } = useLogout()
    const [workouts, setWorkouts] = useState(null);

    //Get request function
    const getWorkouts = async () => {
        if (!user?.token) return;
        try {
            const response = await axios.get('http://localhost:4000/api/Workouts', {
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            });
            const data = response.data
            setWorkouts(data)
        } catch (err) {
            const status = err?.response?.status
            if (status === 401) {
                // Token invalid/expired → log the user out gracefully
                logout()
                setWorkouts(null)
            } else {
                // Optional: surface other errors in console
                console.error("Failed to load workouts:", err?.response?.data || err?.message)
            }
        }
    }

    //post request state
    const [form, setForm] = useState({
        title: "",
        reps: "",
        load: ""
    })

    //delete workout
    const deleteWorkout = async (_id) => {
        if (!user?.token) return;
        try {
            await axios.delete(`http://localhost:4000/api/Workouts/${_id}`,{
                headers:{
                    Authorization: `Bearer ${user.token}`,
                }
            })
            getWorkouts();
        } catch (err) {
            const status = err?.response?.status
            if (status === 401) {
                logout()
                setWorkouts(null)
            } else {
                console.error("Failed to delete workout:", err?.response?.data || err?.message)
            }
        }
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