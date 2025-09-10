import { useState } from "react";
import  toast  from "react-hot-toast";
const Contact = () => {
  const [result, setResult] = useState("");


  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "ce69d433-1c7b-44f5-88e9-c42fef8874e6");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Form Submitted Successfully")
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message)
      setResult("");
    }
  };
  return (
    <div id="contact" className="max-w-4xl  mx-auto px-5">
      <h1 className="text-center font-extrabold text-2xl text-violet-800">REACH OUT TO ME</h1>
      <p className="text-center font-light mt-10">Have any project in mind and looking for someone for collaboration? send me a message now and let's get it done</p>
      <form action="" className="mt-10 p-10 text-white" onSubmit={onSubmit}>
        <div className="flex gap-10 flex-col w-full md:flex-row">
          <div className="flex flex-col">
            <label htmlFor="Name">Name<span className="text-amber-600 ">*</span>:</label>
            <input type="text" name="Name" required placeholder="Enter your name" className="border max-w-full rounded-lg py-3 px-5 bg-gray-900" />
          </div>
          <div className="flex flex-col ">
            <label htmlFor="Email">Email<span className="text-amber-600 ">*</span>:</label>
            <input type="email" name="Email" required placeholder="Enter your email" className="border rounded-lg py-3 px-5 bg-gray-900" />
          </div>

        </div>
        <div className="py-10 ">
          Message <span className="text-amber-600 ">*</span>
          <textarea name="Message" id="" required placeholder="Tell me something" className="border w-full h-56 rounded-lg px-4 py-2 bg-gray-900"></textarea>
        </div>

        <button type="submit" className="border p-3 bg-amber-700 rounded-lg ease-in-out transition-all duration-500 hover:cursor-pointer hover:bg-amber-300">{result ? result : "Send message"}</button>
      </form>
    </div>
  );
}

export default Contact;