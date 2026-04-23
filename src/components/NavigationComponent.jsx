import { Outlet } from "react-router-dom"
import NavigationBar from "./NavigationBar"

export default function NavigationComponent(){
    return <div className="bg-stone-200 min-h-screen">
        <NavigationBar />
        <Outlet />
    </div>
}