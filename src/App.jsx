import React from 'react'
import Loginform from './component/Loginform'

const App = () => {

  const loginForm = (userName, userNumber, userEmail) => {
    console.log(`${userName},${userNumber},${userEmail}`);
  }

  return (
    <>
      <div className='max-w-sm mx-auto mt-10 bg-white shadow-xl rounded-xl p-6'>
        <h1 className='text-center font-semibold text-2xl pb-3'>Login Form</h1>
        <div>
          <Loginform loginForm={loginForm} />
        </div>
      </div>
    </>
  )
}

export default App