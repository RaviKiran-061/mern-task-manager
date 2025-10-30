
import { TaskManagerContext } from "@/context";
import { callLogoutApi } from "@/services";
import { LogOut } from "lucide-react";
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

function Header() {

    const { setUser } = useContext(TaskManagerContext);
    const navigate = useNavigate();

    async function handlelogout() {
        const response = await callLogoutApi();

        if(response?.success) {
            setUser(null);
            navigate('/auth');
        }
    }
    return ( 
        <header className="border-b border-gray-200">
            <div className="container mx-auto h-16">
                <div className="flex h-[64px] items-center w-full justify-between">
                    <div className="w-auto">
                        <h4>Task Manager</h4>
                    </div>

                    <div className="flex gap-4">
                        <Link 
                            to={'/tasks/list'} 
                            className="text-black text-xl font-bold"
                        >Tasks</Link>
                        <Link 
                            to={'/tasks/scrum-board'} 
                            className="text-black text-xl font-bold"
                        >Scrum Board</Link>
                    </div>
                    <div>
                        <LogOut onClick={handlelogout} color="#000" className="cursor-pointer" />
                    </div>

                </div>
            </div>
        </header>
     );
}

export default Header;