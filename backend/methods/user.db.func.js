/**
 * * Library imports
 */
// ? https://www.npmjs.com/package/jsonwebtoken
const jwt = require('jsonwebtoken')

// Gets the data models
const UserModel = require('../models/user.model')
const SnippetModel = require('../models/snippet.model')

class UserService {
  // Method for registering a new user
  static async signUpUser(username, email, password) {
    try {
      // Creates a new user
      const createUser = new UserModel({ username, email, password })

      // Saves the user to the database
      return await createUser.save()
    } catch (error) {
      throw new Error(`Failed to register user: ${error.message}`)
    }
  }

  // Method for checking if a user exists in the database
  static async checkUser(email) {
    try {
      return await UserModel.findOne({ email })
    } catch (error) {
      throw new Error(`Failed to check user: ${error.message}`)
    }
  }

  // Method for generating a JWT token
  static async generateToken(tokenData, secretKey, jwtExpire) {
    return jwt.sign(tokenData, secretKey, { expiresIn: jwtExpire })
  }

  // Method for updating a users username and email
  static async updateData(id, username, email) {
    // Finds the designated user and updates it
    const updatedUserData = await UserModel.findByIdAndUpdate(
      { _id: id },
      { username, email },
      { new: true }
    )

    return updatedUserData
  }

  // Method for deleting all user data
  static async deleteUser(id) {
    const deletedUserData = await UserModel.findOneAndDelete({ _id: id })
    const deletedUserSnippets = await SnippetModel.deleteMany({ userId: id })
    return { deletedUserData, deletedUserSnippets }
  }
}

// Defines functions object to be exported
module.exports = userDbFunc = {
  // Exporting the signUp function for user registration
  signUp: async (req, res, next) => {
    try {
      const { username, email, password } = req.body
      const user = await UserService.checkUser(email)

      if (user) {
        return res
          .status(400)
          .json({ status: false, error: 'User with that email already exists' })
      }

      await UserService.signUpUser(
          username,
        email,
        password
      )
      res.json({ status: true, success: 'User Registered' })
    } catch (error) {
      console.error(error.message)
      res.status(500).json({ status: false, error: 'Failed to register user' })
    }
  },

  // Exporting the signIn function for user authentication
  signIn: async (req, res, next) => {
    try {
      const { email, password } = req.body
      const user = await UserService.checkUser(email)

      if (!user) {
        return res.status(400).json({ status: false, error: 'User does not exist' })
      }

      const isMatch = await user.comparePassword(password)
      if (!isMatch) {
        return res.status(400).json({ status: false, error: 'Invalid password' })
      }

      const tokenData = {
        _id: user._id,
        username: user.username,
        email: user.email,
      }
      const jwtSecret = process.env.JWT_SECRET || 'development-secret'
      const jwtExpire = process.env.JWT_EXPIRE || '24h'
      const token = await UserService.generateToken(tokenData, jwtSecret, jwtExpire)

      res.status(200).json({ status: true, token })
    } catch (error) {
      console.error(error.message)
      res.status(500).json({ status: false, error: 'Failed to login' })
    }
  },

  // Exporting the updateUserData function for updating user data
  updateUserData: async (req, res, next) => {
    try {
      const { id } = req.params
      const { username, email } = req.body

      let updatedData = await UserService.updateData(id, username, email)

      res.json({ status: true, success: updatedData })
    } catch (error) {
      next(error)
    }
  },

  // Exporting the deleteUserData function for deleting all user data
  deleteUserData: async (req, res, next) => {
    try {
      const { id } = req.body
      const { deletedUserData, deletedUserSnippets } = await UserService.deleteUser(id)
      res.json({ status: true, success: { deletedUserData, deletedUserSnippets } })
    } catch (error) {
      next(error)
    }
  },
}
