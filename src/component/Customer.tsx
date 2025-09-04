  import { useState } from "react";
  import type { Form } from "../Data/form";



  function Customer() {
    const [forms, setForms]=useState<Form>({
    id:0,
    Name:'',
    Email:'',
    Message:''
    })
    const [store, setStore]=useState<Form[]>([])

    const updateForm = (e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)=>{
      const {name, value}=e.target;
      setForms((prev)=>({...prev, [name]:value}))
    }
  const upadteStore = (e:React.FormEvent) =>{
    e.preventDefault()
  setStore((prev)=>[...prev, forms]) 
  alert('succesful');
  setForms({
      id:0,
      Name:'',
      Email:'',
      Message:''
    })
  }


    return (
      <div className="flex flex-col h-[100%] md:h-[150%] w-full justify-center items-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:w-[70%] w-[90%]  h-auto place-items-center mx-auto  p-6 bg-white shadow-lg rounded-md gap-8">
        
        {/* Left side (text) */}
        <div className="flex flex-col justify-center">
          <h3 className="text-gray-600 text-sm mb-2">WE'RE HERE TO HELP YOU</h3>
          <h1 className="text-xl md:text-2xl font-light leading-relaxed">
            <span className="font-bold">Discuss</span> Your Problem Here. <br />
            We are here to Help.
          </h1>
        </div>

        {/* Right side (form) */}
        <form onSubmit={upadteStore} className="bg-white p-4  rounded-md shadow-2xl w-[100%] gap-4">
          <div className="flex flex-col">
            <label  className="font-medium text-gray-700 mb-1">Name</label>
            <input name='Name' value={forms.Name} onChange={updateForm}
              type="text"
              placeholder="Enter your name"
              className="p-2 bg-gray-100 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-medium text-gray-700 mb-1">Email</label>
            <input name='Email' value={forms.Email} onChange={updateForm}
              type="email"
              placeholder="Enter your email"
              className="p-2 bg-gray-100 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-medium text-gray-700 mb-1">Message</label>
            <textarea name='Message' value={forms.Message} onChange={updateForm}
              placeholder="Write your message..."
              rows={4}
              className="p-2 bg-gray-100 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white p-4 rounded-md hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>


        {store.length > 0 && (
          <div>
            {store.map((item)=>
              <div key={item.id}>
              <h1 className="text-2xl">Name: {item.Name}</h1>
              <h1 className="text-2xl">Message: {item.Message}</h1>
              <h1 className="text-2xl">Email: {item.Email}</h1>
              <h1>We will reply very soon</h1>
            </div>)}
          </div>
        )}

      </div>
      </div>
    );
  }

  export default Customer;
