import PostList from "../Components/PostList"
import {Link} from "react-router-dom"


function Home() {
  return (
    <div>
            <h1>Blog App</h1>
            <Link to = "/create"> + Create Post </Link>
            <PostList/>
    </div>
  )
}

export default Home