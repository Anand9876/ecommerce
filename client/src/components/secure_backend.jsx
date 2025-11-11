import { Outlet,useNavigate,Navigate } from "react-router-dom";

const ProtectedScreen=()=>{
    const navigate=useNavigate()
    const user =null;
    return user?(<Outlet/>,navigate('/home')):<Navigate to='/'></Navigate>
}
export default ProtectedScreen;