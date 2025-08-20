import React, { useState } from 'react'

const Loginform = ({ loginForm }) => {

    const [userName, setUserName] = useState("");
    const [userContact, setUserContact] = useState("");
    const [userEmail, setUserEmail] = useState("")
    const [errors, setErrors] = useState({});


    // Form Validation

    const validation = () => {
        const newErrors = {};

        if (!userName.trim()) {
            newErrors.userName = "Name is Required";
        }
        if (!userContact.trim()) {
            newErrors.userContact = "Mobile Number is Required";
        }
        if (!userEmail.trim()) {
            newErrors.userEmail = "Email is Required"
        };
        return newErrors;
    };
    //User Name
    const handleUserName = (e) => {
        setUserName(e.target.value);
        if (errors.userName) {
            setErrors({ ...errors, userName: "" })
        }
    }
    // User Contact NUmber
    const handleUserContact = (e) => {
        setUserContact(e.target.value);
        if (errors.userContact) {
            setErrors({ ...errors, userContact: "" });
        }
    }
    // User Email
    const handleUserEmail = (e) => {
        setUserEmail(e.target.value);
        if (errors.userEmail) {
            setErrors({ ...errors, userEmail: '' })
        }
    }
    // Form Submit

    const handleForm = () => {
        const validateForm = validation();
        if (Object.keys(validateForm).length > 0) {
            setErrors(validateForm);
            return;
        }
        setErrors({});
        loginForm(userName, userContact, userEmail);
        setUserName("");
        setUserContact("");
        setUserEmail("")
    }


    return (
        <>
            <div>
                {/* Name */}
                <div className='mb-4'>
                    <input
                        type="text"
                        value={userName}
                        onChange={handleUserName}
                        placeholder="Enter your name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {
                        errors.userName && <p className="text-red-500  text-sm">{errors.userName}</p>
                    }
                </div>
                {/* Mobile Number */}
                <div className='mb-4'>
                    <input
                        type="text"
                        value={userContact}
                        onChange={handleUserContact}
                        placeholder="Enter your mobile number"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {
                        errors.userContact && <p className="text-red-500 text-sm">{errors.userContact}</p>
                    }
                </div>
                {/* Email */}
                <div className='mb-4'>
                    <input
                        type="email"
                        value={userEmail}
                        onChange={handleUserEmail}
                        placeholder="Enter your email"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {
                        errors.userEmail && <p className="text-red-500 text-sm">{errors.userEmail}</p>
                    }
                </div>
                {/* Submit Button */}
                <button
                    onClick={handleForm}
                    className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300">
                    Submit
                </button>

            </div>
        </>
    )
}

export default Loginform