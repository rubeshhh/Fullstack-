import User from '../model/User.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

let users = [
  { id: 1, name: "Rubesh" },
  { id: 2, name: "Jane" },  
];

export const RegisterUser = async (req, res) => {
  const name = req.body.name;
  const email = req.body.email;
  const password = req.body.password;

  console.log(name, email, password);

  try {
    const user = await User.findOne({ email: email });
    if (user) {
      return res.json({ message: "User already exists" });
    } else {
      const hashPass = await bcrypt.hash(password.toString(), 10);
      await User.create({
        name: name,
        email: email,
        password: hashPass
      }).then((newUser) => 
        res.json({ message: "User Registered Successfully", name: newUser.name })
      );
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

export const LoginUser = async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  try {
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.json({ message: "User doesn't exist" });
    } else {
      const match = await bcrypt.compare(password.toString(), user.password); // fixed variable name
      if (!match) {
        return res.json({ message: "Invalid Credentials" });
      } else {
        const token = jwt.sign({ id: user._id }, "jwt-secret-token", { expiresIn: "10d" });
        return res.json({
          message: "Login successful",
          token: token,
          name: user.name // ✅ send name to frontend
        });
      }
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
