const authService = require("../services/authService");

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const invalidFields = [];

    if (!name) invalidFields.push("name");
    if (!email) invalidFields.push("email");
    if (!password) invalidFields.push("password");

    if (invalidFields.length > 0) {
      return res.status(400).json({
        message: "Required fields are missing or invalid.",
        invalidFields
      });
    }

    const result = await authService.register({ name, email, password });
    return res.status(201).json(result);
  } catch (error) {
    return next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "email and password are required." });
    }

    const result = await authService.login({ email, password });
    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  register,
  login
};
