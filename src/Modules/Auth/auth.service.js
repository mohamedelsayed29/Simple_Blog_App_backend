import connection from "../../DB/connection.js";

export const signUp = (req, res) => {
    const {
        first_name,
        middle_name,
        last_name,
        email,
        password,
        DOB,
        confirm_password,
    } = req.body;

    if (!first_name || !last_name || !email || !password || !confirm_password) {
        return res.status(400).json({ message: "Please fill all required fields" });
    }

    if (password !== confirm_password) {
        return res.status(400).json({ message: "Password and Confirm Password do not match" });
    }

    const checkQuery = `SELECT * FROM Users WHERE email = ?`;
    connection.execute(checkQuery, [email], (err, results) => {
        if (err) return res.status(500).json({ message: err.message });

        if (results.length > 0) {
            return res.status(409).json({ message: "Email already exists!" });
        }

        const insertQuery = `
            INSERT INTO Users (first_name, middle_name, last_name, email, password, DOB)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        const values = [
            first_name ,
            middle_name ,
            last_name ,
            email ,
            password ,
            DOB ,
        ];

        connection.execute(insertQuery, values, (err, result) => {
            if (err) return res.status(500).json({ message: err.message });
            return res.status(201).json({
                message: "User registered successfully!",
                insertedId: result.insertId
            });
        });
    });
}

export const login = (req, res) => {
    const {email,password} = req.body;

    const checkQuery = `SELECT * FROM Users WHERE email = ? AND password = ?`;

    connection.execute(checkQuery, [email , password], (err, results) => {
        if (err) return res.status(500).json({ message: err.message });

        if(results.length === 0){
            return res.status(401).json({ message: "Invalid email or password!" });
        }

        return res.status(200).json({ message: "Login successful!" , data: results  });
    });
}  