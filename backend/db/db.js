/**
 * * Library imports
 */
const mongoose = require('mongoose')
require('dotenv').config()

const { DB_URL } = process.env
mongoose.set('strictQuery', true)

/**
 * Connects to MongoDB database
 */
const connectDb = async () => {
  try {
    await mongoose.connect(DB_URL)
    console.log('Mongoose connected to MongoDB database')
  } catch (error) {
    console.error('Database connection failed:', error.message)
    throw error
  }
}

module.exports = connectDb
