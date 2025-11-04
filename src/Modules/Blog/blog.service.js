import connection from "../../DB/connection.js";

export const createBlog = (req,res,next)=>{

    const {title,content,user_id} = req.body;
    const query = `SELECT * FROM Users WHERE id = ?`;
    connection.execute(query,[user_id],(err,results)=>{
        if(err){
            return res.status(500).json({message: err.message})
        }
        if(results.length === 0){
            return res.status(404).json({message: "User not found!"});
        }

        const insertQuery = `
            INSERT INTO blogs (title, content, user_id)
            VALUES (?, ?, ?)
        `;
        connection.execute(insertQuery,[title,content,user_id],(err, results)=>{
            if(err){
                return res.status(500).json({message:err.message});
            }
            return res.status(201).json({message:"Blog Created Successfully!",data:results});
        })
    })


}

export const updateBlog = (req,res,next)=>{

    const {blogid} = req.params;
    const {title,content , user_id} = req.body;

    const userQuery = `SELECT * FROM Users WHERE id = ?`;

    connection.execute(userQuery,[user_id],(err,results)=>{
        if(err){
            return res.status(500).json({message: err.message})
        }
        if(results.length === 0){
            return res.status(404).json({message: "User not found!"});
        }

        // Check if blog exists
        const blogQuery = `SELECT * FROM blogs WHERE id = ?`;
        connection.execute(blogQuery,[blogid],(err,results)=>{
            if(err){
                return res.status(500).json({message: err.message})
            }
            if(results.length === 0){
            return res.status(404).json({message: "Blog not found!"});
            }   
            // Check user is author of blog or not
            if(user_id === results[0].user_id){
                //update blog   
                const updateQuery = `UPDATE blogs SET title = ?, content = ? WHERE id = ?`;
                connection.execute(updateQuery,[title,content,blogid],(err,results)=>{
                    if(err){
                        return res.status(500).json({message: err.message})
                    }
                    return res.status(200).json({message: "Blog updated successfully!",data: results});
                })

            }else{
                return res.status(403).json({message: "You are not authorized to update this blog!"});
            }
        })
    })
    
}

export const deleteBlog = (req,res,next)=>{

    const {blogid} = req.params;
    const {user_id} = req.body;

    const userQuery = `SELECT * FROM Users WHERE id = ?`;

    connection.execute(userQuery,[user_id],(err,results)=>{
        if(err){
            return res.status(500).json({message: err.message})
        }
        if(results.length === 0){
            return res.status(404).json({message: "User not found!"});
        }

        // Check if blog exists
        const blogQuery = `SELECT * FROM blogs WHERE id = ?`;
        connection.execute(blogQuery,[blogid],(err,results)=>{
            if(err){
                return res.status(500).json({message: err.message})
            }
            if(results.length === 0){
            return res.status(404).json({message: "Blog not found!"});
            }   
            // Check user is author of blog or not
            if(user_id === results[0].user_id){
                //delete blog   
                const DeleteQuery = `DELETE FROM blogs  WHERE id = ? AND user_id = ?`;
                connection.execute(DeleteQuery,[user_id , blogid],(err,results)=>{
                    if(err){
                        return res.status(500).json({message: err.message})
                    }
                    return res.status(200).json({message: "Blog Deleted successfully!",data: results});
                })

            }else{
                return res.status(403).json({message: "You are not authorized to Delete this blog!"});
            }
        })
    })
    
}

export const getAllBlogs = (req,res,next)=>{
    const query = `SELECT * FROM blogs`;
    connection.execute(query,[],(err,results)=>{
        if(err){
            return res.status(500).json({message: err.message})
        }
        if(results.length === 0){
            return res.status(404).json({message: "No Blogs found!", data:results});
        }
        return res.status(200).json({data: results});
    })
}

export const getBlogById = (req,res,next)=>{
    const {blogid} = req.params;
    const query = `SELECT * FROM blogs WHERE id = ?`;
    connection.execute(query,[blogid],(err,results)=>{
        if(err){
            return res.status(500).json({message: err.message})
        }
        if(results.length === 0){
            return res.status(404).json({message: "Blog not found!"});
        }
        return res.status(200).json({data: results});
    })
}