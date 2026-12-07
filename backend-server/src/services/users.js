import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

import { User } from '../db/models/user.js'

export async function createUser({ username, password }) {
  const hashedPassword = await bcrypt.hash(password, 10)
  const user = new User({ username, password: hashedPassword })
  return await user.save()
}

export async function loginUser({ username, password }) {
  console.log(password);
  const user = await User.findOne({ username })
  console.log(user);
  if (!user) {
    throw new Error('invalid username!')
  }
  console.log(user.username);
  const isPasswordCorrect = await bcrypt.compare(password, user.password)
    console.log(!isPasswordCorrect);
  if (!isPasswordCorrect) {
    throw new Error('invalid password!')
  }
  const token = jwt.sign({ sub: user._id }, process.env.JWT_SECRET, {
    expiresIn: '24h',
  })
  return token
}



export async function getUserInfoById(userId) {
  try {
    const user = await User.findById(userId)
    if (!user) return { username: userId }
    return { username: user.username }
  } catch (err) {
    return { username: userId }
  }
}
