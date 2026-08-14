import Home from "./Pages/Home"
import { BrowserRouter,Routes, Route } from "react-router-dom"
import CreatePost from "./Components/CreatePost"
import  EditPost from "./Components/EditPost"
function App(){
        return(
            <BrowserRouter>
                <Routes>
                    <Route path = "/" element = {<Home/>}></Route>
                    <Route path = "/create" element = {<CreatePost/>}></Route>
                    <Route path = "/edit:id" element = {<EditPost/>}></Route>
                </Routes>
            </BrowserRouter>
        )
}
export default App;