import React from 'react'
import Container from './Container'
import { useState } from 'react'
import { IoEyeOffOutline } from "react-icons/io5";
import { IoEyeOutline } from "react-icons/io5";


const SignUp = () => {

  const [show, setShow] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [emailError, setEmailError] = useState("")
  const [passwordError, setPasswordError] = useState("")

  const handleClick = (e) => {

    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    e.preventDefault()
    if (!emailRegex.test(email)) {
      setEmailError("please enter your valid email")
    }
    if (email == "") {
      setEmailError("please enter your email")
    }
    if (!passRegex.test(password)) {
      setPasswordError("minimum 8 characters,uppercase,lowercase,number and special character needed")
    }
    if (password == "") {
      setPasswordError("please enter your password")
    }
  }

  const handleEmailChange = (e)=>{
    setEmail(e.target.value)
    setEmailError("")
  }

  return (
    <>
      <Container>
        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
          <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
              <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                Create an account
              </h1>
              <form className="space-y-4 md:space-y-6" >
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
                  <input onChange={handleEmailChange} type="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@company.com" />
                  <p className='text-red-600'>{emailError}</p>
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
                  <div className='relative'>
                    <input onChange={(e) => setPassword(e.target.value)} type={show ? "text" : "password"} placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                    <p className='text-red-600'>{passwordError}</p>
                    {
                      show ?
                      <IoEyeOutline onClick={() => setShow(!show)} className='absolute top-3 right-3 text-xl cursor-pointer' />
                      :
                      <IoEyeOffOutline  onClick={() => setShow(!show)} className='absolute top-3 right-3 text-xl cursor-pointer' />
                    }
                  </div>
                </div>

                <button onClick={handleClick} className="w-full text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">Create an account</button>

              </form>
            </div>
          </div>
        </div>

      </Container>
    </>
  )
}

export default SignUp