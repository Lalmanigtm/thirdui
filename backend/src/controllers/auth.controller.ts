import { Request, Response } from "express";
import { genToken } from "../configs/token.js";
import User from "../models/user.model.js";

// Google login / signup
export const googleAuth = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;

    let user = await User.findOne({
      email,
    });

    // Create user if not found
    if (!user) {
      user = await User.create({
        name,
        email,
      });
    }

    // Generate token
    const token = await genToken(user._id.toString());

    // Save token in cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Google auth failed",
    });
  }
};

// Logout
export const logout = async (req: Request, res: Response) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    });

    return res.status(200).json({
      success: true,
      message: "Logout successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to logout",
    });
  }
};
