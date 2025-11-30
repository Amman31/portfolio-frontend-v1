
import { ReactNode } from "react"
import { Navigate } from "react-router-dom";
import { auth_key } from "../config/config";

interface Props {
    children: ReactNode;
}

const ProtectedRoutes = ({ children }: Props) => {

    return localStorage.getItem('auth') === auth_key ? children : <Navigate to='/login' />
}

export default ProtectedRoutes
