// import React from 'react'

import { useFormik } from "formik";
import *as Yup from "yup";

const Contactus = () => {
    const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .max(8, "Name max  least 8 characters")
      .required("Name is required"),
    email: Yup.string()
      .email("invailde email")
      .required("Name is required"),

  });
    const formik = useFormik({
    initialValues: {
      name: ""
    },

    validationSchema,

    onSubmit: (values) => {
      console.log("Contact Form Data:", values);
      alert("Your message has been submitted!");
      formik.resetForm();
      console.log("formik.resetForm",formik.resetForm);
      
    },
  });

  return <>
   <div className="min-h-screen bg-gray-50 py-12 px-4">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow">

        <h1 className="text-3xl font-bold text-gray-800 text-center">
          Contact Us
        </h1>

        <p className="text-gray-500 text-center mt-2 mb-8">
          Have a question? We'd love to hear from you.
        </p>

        <form onSubmit={formik.handleSubmit} className="space-y-5">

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
          <div>
            <label className="block mb-2 font-medium">email</label>
            <input
              type="text"
              placeholder="Enter your email"
              {...formik.getFieldProps("email")}
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.email}
              </p>
            )}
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

export default Contactus