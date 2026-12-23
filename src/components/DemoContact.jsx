import { useFormik } from 'formik'
import *as Yup from 'yup'
import React, { useState } from 'react'

const DemoContact = () => {
    // const [name,setName] = useState({   name:''})

    const validationSchema = Yup.object({
        name: Yup.string()
            .min(3, "Name must be at least 3 characters")
            .max(10, ("Name max 10 characters"))
            .required("must have name ")
    })
    const formik = useFormik({
        initialValues: { name: "" },
        validationSchema,
        onSubmit: (values, { resetForm }) => {
            // console.log("Contact Form Data:", values);
            alert("Your message has been submitted!");
            resetForm();
        }
    })
    return <>
        <div className='min-h-screen '>

            <div className=' flax justify-center text-center rounded-2xl'>
                <h1 className='font-extrabold text-7xl'> Get In Touch</h1>
                <p className='mt-4'>Have questions, suggestions, or just want to say hi?
                    We're here to help.</p>
            </div>

            <div className='bg-slate-200 rounded-2xl  p-4 mx-auto text-center w-1/2'>
                <form onSubmit={formik.handleSubmit} >
                    <div>
                       <div>
            <label className="block mb-2 font-medium">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              {...formik.getFieldProps("name")}
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.name}
              </p>
            )}
          </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        Send Message
                    </button>
                </form>

            </div>

        </div>
    </>
}

export default DemoContact