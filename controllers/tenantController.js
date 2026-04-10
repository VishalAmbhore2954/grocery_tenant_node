import sequelize from "../config/tenantDB.js";

export const createTenant = async (req, res) => {
  try {
    const { shopname, domainname, email, password } = req.body;

    // ✅ Validation message
    if (!shopname || !domainname || !email || !password) {
      return res.status(400).send({
        success: false,
        message: "All fields (shopname, domainname, email, password) are required",
      });
    }

    const query = `
      INSERT INTO tenant (shopname, domainname, email, password)
      VALUES (?, ?, ?, ?)
    `;

    await sequelize.query(query, {
      replacements: [shopname, domainname, email, password],
    });

    // ✅ Success message
    res.status(201).send({
      success: true,
      message: "Tenant data created successfully",
      data: {
        shopname,
        domainname,
        email,
      },
    });

  } catch (error) {
    console.error(error);

    // ✅ Handle duplicate entry (MySQL error)
    if (error.original?.code === "ER_DUP_ENTRY") {
      return res.status(400).send({
        success: false,
        message: "Email or domain already exists",
      });
    }

    // ✅ Generic error
    res.status(500).send({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};