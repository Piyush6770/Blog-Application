import {getPosts,deletePosts} from "../services/api"
import { useState,useEffect } from "react"
import { Link } from "react-router-dom"

const PostList = () => {
    const [posts,setPosts] = useState([]);
    const [loading,setLoading] = useState(false);
    const [error, setError] = useState(null);

    const loadPosts=async()=> {
        try{
            setLoading(true);
            const res = await getPosts();
            setPosts(res.data);
        }
        catch{
            setError("Failed to Load Post");
        }
        finally{
            setLoading(false);
        }
    }
        const handleDelete=async(id)=>{
            if(window.confirm("Are you sure you want to delete this Post")) return ;
            try{
                await deletePosts(id);
                setPosts((pre) => pre.filter((p)=> p.id !== id));
            }
            catch{
                alert("Failed to delete");
            }
        }
        useEffect(()=>{
            loadPosts();
            },[]
        );
        if(loading) return <p>Loading Posts..</p>
        if(error) return <p>{error}</p>

        return (
            <div>
                {
                    posts.map((post)=>(
                        <div key={post.id}>
                            <h2>{post.title}</h2>
                            <p>{post.content}</p>
                            <p>BY {post.author}</p>
                            <div><Link to = {`/edit/${post.id}`}>Edit </Link>
                                <button onClick = {()=> handleDelete(post.id)}> Delete </button>
                            </div>    
                        </div>
                    ))

                }
            </div>
        )

    
 
}

export default PostList
