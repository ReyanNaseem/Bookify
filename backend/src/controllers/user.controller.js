import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Register User
const registerUser = async (req, res)=>{
//   console.log('Request body:', req.body);

    try {
      const { username, email, password, address } = req.body;
      
      // check for email and password
      if (!username || !email || !password || !address) {
        return res.status(400).json({
          message: "Required field is missing",
        });
      }

      // check user exist or not
      const existUser = await User.findOne({ email });
      if (existUser) {
        return res.status(409).json({
          message: "Email already exist",
        });
      }

      // hash password
      const hashPass = bcrypt.hashSync(password, 10);

      // sent the object in the database
      const objToSend = {
        username,
        email,
        password: hashPass,
        address
      };

      const createUser = await User.create(objToSend);
      const user = await User.findById(createUser._id).select('-password');

      let token = jwt.sign(
        {
          id: user._id,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1h",
        }
      );

      // signup user
      return res.status(201).json({
        message: "User register successfully",
        user,
        // token
      });

    } catch (error) {
      console.error("Register error:", error);
      return res.status(500).json({
        message: "An error occurred while register user",
        error: error.message,
      });

    }
}

// Login User
const loginUser = async (req, res)=>{
  try {
    const { email, password } = req.body;

    if( !email || !password ){
      return res.status(401).json({
        message: 'Required field is missing'
      })
    }

    const existUser = await User.findOne({email});

    if(!existUser){
      return res.status(400).json({
        message: 'Invalid credentials'
      })
    }

    const checkPass = await bcrypt.compare(password, existUser.password);

    if(!checkPass){
      return res.status(400).json({
        message: 'Invalid credentials'
      })
    }

    let token = jwt.sign(
    { id: existUser._id },
    process.env.JWT_SECRET, 
    { expiresIn: "7d" }
    );

    
    const user = await User.findById(existUser._id).select("-password")

    return res.status(201).json({
      message: 'User login successfully',
      token,
      user
    })

  } catch (error) {
    return res.status(500).json({
      message: 'An error occur while login user',
      error: error.message
    })
  }
}

// Get User
const getUser = async (req, res)=>{
  try {
    const user = await User.findById(req.user._id).select("-password");
    return res.status(200).json({
      message: "User fetched successfully",
      user
    })
  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while fetching user",
      error: error.message
    })
  }
}

// update address
const updateAddress = async(req, res)=>{
    try {

        const {id} = req.params;
        const {address} = req.body;
        const user = await User.findByIdAndUpdate(id,{address},{new: true})

        if(!user){
            return res.status(404).json({
                message: 'user not found'
            })
        }

        return res.status(200).json({
            message: 'user address updated successfully',
            user
        })

    } catch (error) {
        
        return res.status(500).json({
            message: 'An error occur while updating user address',
            error: error.message
        })

    }
}

export {
    registerUser,
    loginUser,
    getUser,
    updateAddress
};