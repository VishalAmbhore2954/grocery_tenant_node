import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const createDB = async () => {
  try {
    const sequelize = new Sequelize(
      process.env.DB_NAME,
      process.env.DB_USER,
      process.env.DB_PASSWORD,
      {
        host: process.env.DB_HOST,
        dialect: "mysql",
      }
    );

    // Test connection
    await sequelize.authenticate();
    console.log("Database connected successfully ✅");

    // Query (replace 'users' with your table name)
    const [result] = await sequelize.query(
      "SELECT * FROM tenant WHERE id = 1"
    );

    console.log("Tenant data is:", result[0]);

    const checkDBExists = await new Sequelize("",process.env.DB_USER, process.env.DB_PASSWORD, {
      host: process.env.DB_HOST,
      dialect: "mysql",
    });

    const createDBQuery = `CREATE DATABASE IF NOT EXISTS ${result[0].shopname}_${result[0].id}`;
    await sequelize.query(createDBQuery);
    console.log(`Database '${result[0].shopname}_${result[0].id}' created or already exists ✅`);

    const sequelizeTenant = new Sequelize(
      `${result[0].db_name}_${result[0].id}`,
      process.env.DB_USER,
      process.env.DB_PASSWORD,
      {
        host: process.env.DB_HOST,
        dialect: "mysql",
      }
    );


  } catch (error) {
    console.error("Database error ❌:", error);
  }


};

export default createDB;