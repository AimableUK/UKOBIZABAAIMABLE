import { useState, useEffect } from "react";
import { Formik, Field, ErrorMessage, Form } from "formik";
import SubmitSchema from "../ContactSchema/SubmitSchema";
import emailjs from "@emailjs/browser";
import { pinwheel } from "ldrs";

pinwheel.register();

const Contact = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  async function handleSubmit(values, actions) {
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_KEY,
        import.meta.env.VITE_EMAILJS_TEMPLATE_KEY,
        {
          name: values.name,
          email: values.email,
          phone: values.phone,
          address: values.address,
          message: values.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setSubmitStatus("success");
    } catch (error) {
      setSubmitStatus("error", error);
    } finally {
      actions.resetForm();
      setShowMessage(true);
    }
  }

  useEffect(() => {
    if (submitStatus) {
      const timer = setTimeout(() => {
        setShowMessage(false);
        setSubmitStatus(null);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [submitStatus]);

  const inputClass =
    "w-full rounded-lg border border-primaryBorder/50 bg-white px-4 py-2.5 outline-none text-primaryText font-medium placeholder:font-normal placeholder:text-gray-400 focus:border-primaryBorder focus:ring-2 focus:ring-primaryBorder/30 transition";

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col gap-6 py-2">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-serif font-semibold">Get in touch</h2>
        <span className="w-16 h-[4px] bg-primaryText rounded"></span>
        <span className="w-8 h-[4px] bg-primaryBorder rounded"></span>
        <p className="mt-2 opacity-75">
          Have a project, a role or an idea in mind? Send a message and I'll
          get back to you as soon as I can.
        </p>
      </div>

      <Formik
        initialValues={{ name: "", email: "", message: "" }}
        validationSchema={SubmitSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="detail-box flex flex-col gap-4 rounded-xl border border-primaryBorder/40 p-5 sm:p-6 shadow-sm">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-semibold">
                Name
              </label>
              <Field
                type="text"
                id="name"
                name="name"
                placeholder="Your full name"
                className={inputClass}
              />
              <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-semibold">
                Email
              </label>
              <Field
                type="text"
                id="email"
                name="email"
                placeholder="you@example.com"
                className={inputClass}
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-sm font-semibold">
                Message
              </label>
              <Field
                as="textarea"
                id="message"
                name="message"
                rows={6}
                placeholder="Tell me about your project or opportunity..."
                className={`${inputClass} resize-y`}
              />
              <ErrorMessage
                name="message"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 w-full flex items-center justify-center rounded-lg bg-primaryBorder px-5 py-3 font-bold text-white shadow-md hover:shadow-lg hover:brightness-110 active:scale-[0.99] disabled:opacity-70 transition"
            >
              {isSubmitting ? (
                <l-pinwheel size="20" stroke="3.5" speed="0.9" color="white" />
              ) : (
                "Send message"
              )}
            </button>

            {showMessage && submitStatus === "success" && (
              <p className="rounded-lg bg-green-100 text-green-800 text-sm px-4 py-2">
                Message sent successfully!
              </p>
            )}
            {showMessage && submitStatus === "error" && (
              <p className="rounded-lg bg-red-100 text-red-800 text-sm px-4 py-2">
                Failed to send message. Please try again.
              </p>
            )}
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Contact;
