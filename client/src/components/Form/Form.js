import React from 'react'
import { useEffect, useContext } from 'react'
import axios from "axios"
import { Data } from "../../context/WorkoutContext"
import "./FormStyle.css"
import { useAuthContext } from "../../Hooks/useAuthContext"

const Form = () => {

    const { user } = useAuthContext()
    const { workouts, setWorkouts, form, setForm, getWorkouts, updateForm, setUpdateForm } = useContext(Data)

    //create for function
    const updateFormField = (e) => {
        const { name, value } = e.target

        setForm({
            ...form,
            [name]: value,
        })
    }

    const createWorkout = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:4000/api/Workouts",
                form,
                {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    }
                }
            );

            setWorkouts([...workouts, response.data]);

            setForm({
                title: "",
                reps: "",
                load: ""
            });

            getWorkouts();
        } catch (error) {
            console.error("Workout creation failed:", error.response?.data?.error || error.message);
        }
    }


    //update function
    const handleUpdateFieldChange = (e) => {
        const { name, value } = e.target;

        setUpdateForm({
            ...updateForm,
            [name]: value
        })
    }


    const updateWorkout = async (e) => {
        e.preventDefault();

        const { _id, title, reps, load } = updateForm;

        try {
            await axios.patch(
                `http://localhost:4000/api/Workouts/${_id}`,
                { title, reps, load },
                {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    }
                }
            )

            await getWorkouts(); // ⏳ wait until data is refreshed

            setUpdateForm({
                _id: null,
                title: "",
                reps: "",
                load: ""
            });
        } catch (error) {
            console.error("Update failed:", error.response?.data || error.message);
        }
    }

    return (
        <>
            {!updateForm._id && (
                <div className='form'>
                    {/* // create form */}

                    <h1>Create Record</h1>
                    <form onSubmit={createWorkout}>
                        <div className='field'>
                            <label htmlFor="">Title</label>
                            <input type='text' name='title' value={form.title} onChange={updateFormField} />
                        </div>
                        <div className='field'>
                            <label htmlFor="">Reps</label>
                            <input type='tel' name='reps' value={form.reps} onChange={updateFormField} />
                        </div>
                        <div className='field'>
                            <label htmlFor="">Load(in kg):</label>
                            <input type='tel' name='load' value={form.load} onChange={updateFormField} />
                        </div>
                        <br />
                        <button>submit</button>
                    </form>
                </div>
            )}

            {/* update form */}
            {/* Using value={form.title} in input makes it controlled by React.
It keeps input synced with state, so you can update, clear, or fill it programmatically. */}
            {updateForm._id && (
                <div className='form'>
                    <form onSubmit={updateWorkout}>
                        <h1>Edit Record</h1>
                        <div className='field'></div>
                        <label htmlFor="">Title</label>
                        <input type='text' name='title' value={updateForm.title} onChange={handleUpdateFieldChange} />
                        <div className='field'></div>
                        <label htmlFor="">Reps</label>
                        <input type='tel' name='reps' value={updateForm.reps} onChange={handleUpdateFieldChange} />
                        <div className='field'></div>
                        <label htmlFor="">Load(in kg):</label>
                        <input type='tel' name='load' value={updateForm.load} onChange={handleUpdateFieldChange} />
                        <br />
                        <button>Update</button>
                    </form>
                </div>
            )}
        </>

    )
}

export default Form