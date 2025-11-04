import connection from "../../DB/connection.js";

export const searchUser = (req,res,next)=>{
    const {first_name} = req.query;
    const query = `SELECT * FROM Users WHERE first_name LIKE ?`;
    connection.execute(query,[`%${first_name}%`],(err,results)=>{
        if(err){
            return res.status(500).json({message: err.message})
        }
        if(results.length === 0){
            return res.status(404).json({message: "No Users found!", data:results});
        }
        return res.status(200).json({data: results});
    })
}
export const getUserById = (req,res,next)=>{
    const {id} = req.params;
    const query = `SELECT * FROM Users WHERE id = ?`;
    connection.execute(query,[id],(err,results)=>{
        if(err){
            return res.status(500).json({message: err.message})
        }
        if(results.length === 0){
            return res.status(404).json({message: "User not found!"});
        }
        return res.status(200).json({data: results});
    })
}

export const updateUser = (req,res,next)=>{
    const {id} = req.params;
    const {first_name,middle_name,last_name} = req.body;
    const query = `UPDATE Users SET first_name = ?, middle_name = ?, last_name = ? WHERE id = ?`;
    connection.execute(query,[first_name,middle_name,last_name,id],(err,results)=>{
        if(err){
            return res.status(500).json({message: err.message})
        }
        return  res.status(200).json({message: "User updated successfully!", data: results});
    })
}