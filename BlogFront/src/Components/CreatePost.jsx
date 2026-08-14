import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPosts } from "../Services/api";

function CreatePost() {
   const navigate = useNavigate();

   const [title, setTitle] = useState("");
   const [content, setContent] = useState("");
   const [author, setAuthor] = useState("");
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState(null);

   const handleSubmit = async (e) => {
      e.preventDefault();

      setError(null);
      setLoading(true);

      try {
         const payload = {
            title,
            content,
            author
         };

         await createPosts(payload);
         navigate("/");
      } catch (err) {
         setError("Failed to create post");
      } finally {
         setLoading(false);
      }
   };

   return (
      <div>
         <h2>Create Post</h2>

         {error && <p>{error}</p>}

         <form onSubmit={handleSubmit}>

            <div>
               <label>Title</label>
               <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
               />
            </div>

            <div>
               <label>Content</label>
               <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
               />
            </div>

            <div>
               <label>Author</label>
               <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
               />
            </div>

            <button type="submit" disabled={loading}>
               {loading ? "Creating..." : "Create Post"}
            </button>

         </form>
      </div>
   );
}

export default CreatePost;  