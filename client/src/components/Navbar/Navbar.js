import "../Navbar/NavbarStyles.css"
import { Link } from 'react-router-dom'
import { useLogout } from "../../Hooks/useLogout"
import { useAuthContext } from "../../Hooks/useAuthContext"

const Navbar = () => {
    const {user}= useAuthContext()
    const { logout } = useLogout()

    const handleClick = () => {
        logout();
    }
    return (
        <nav>
            <Link to="/">
                WorkoutBuddy
            </Link>
            
                {user && (
                    <div className="logout">
                    <span>{user.email}</span>
                    <button onClick={handleClick}>LOGOUT</button>
                </div>
                )}
                {!user && 
                <div className='auth'>
                    <Link to="/signup" >sign up</Link>
                    <Link to="/login">login</Link>
                </div>
                }
                
            
        </nav>
    )
}

export default Navbar