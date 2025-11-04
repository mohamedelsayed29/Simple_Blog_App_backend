import mysql from 'mysql2';

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'P@ssword123!',
    port: '3306',
    database: 'BlogDB',
});
connection.connect((err) =>{
    if(err){
        console.log(`Error connecting to database: ${err.message}`);
        return
    }
    console.log("Connecting Done !");
})
export default connection;