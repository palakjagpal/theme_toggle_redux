import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/theme/themeSlicer";

function Navbar(){
    const dispatch = useDispatch();

    const theme = useSelector(
        (state) => state.theme.mode
    )

    return(
        <>
            <nav className="navbar">
                <h2>Theme Toggle</h2>
                <button onClick={
                    () => dispatch(toggleTheme())
                }>
                    {
                        theme === "light" ? "Dark" : "Light"
                    }
                </button>
            </nav>
        </>
    )
}

export default Navbar;