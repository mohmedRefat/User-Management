import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const generateToken = (id, userName, email) => {
  try {
    const token = jwt.sign(
      {
        id,
        username: userName,
        email,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_Expire },
    );
    return token;
  } catch (err) {
    throw new Error("Failed to generate web token");
  }
};

export const hashPassword = async (pass) => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(pass, salt);
    return hashedPassword;
  } catch (err) {
    throw new Error("Failed to hash password");
  }
};

export const comparePass = async (pass, hashPass) => {
  try {
    const isMatch = await bcrypt.compare(pass, hashPass);
    return isMatch;
  } catch (err) {
    throw new Error("The password is not matched");
  }
};

