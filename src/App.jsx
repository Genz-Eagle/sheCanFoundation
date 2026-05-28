import { useState } from 'react';
import './App.css'

function App(){

  const[name, setName]= useState('')
  const[email, setEmail]= useState('')
  const[message, setMessage]= useState('');
  const[arr, setArr] = useState([]);

  const submitHandler = (e) => {
    console.log("form Submitted")
    setArr([...arr, {name, email, message}])
    console.log(arr)
    e.preventDefault();
    setName('');
    setEmail('');
    setMessage('');
  }
  return(
    <>
    <div className='bg-blue-100 h-screen w-screen flex justify-center flex-col items-center'>
      <div className='bg-white h-100 w-100 p-4'>
        <h1 className='text-center mb-6 text-4xl text-blue-600 font-bold'>She Can Foundation</h1>
        <form onSubmit={submitHandler} className='flex flex-col gap-4'>
          <input className='border border-gray-400 rounded p-2 text-xl' type='text' placeholder='Name' value={name} onChange={(elem)=>{
            setName(elem.target.value)
            console.log(elem.target.value)
          }}></input>

          <input className='border border-gray-400 rounded p-2 text-xl' type='text' placeholder='Email' value={email} onChange={(elem)=>{
            setEmail(elem.target.value)
            console.log(elem.target.value)
          }}></input>

          <textarea className='h-28 border border-gray-400 rounded p-2 text-xl' type='text' placeholder='Message' value={message} onChange={(elem)=>{
            setMessage(elem.target.value)
            console.log(elem.target.value)}}></textarea>

          <button className='bg-blue-600 p-2 text-white font-semibold text-3xl rounded-xl'>Submit</button>

        </form>
      </div>

      <div className='h-20 w-90 text-xl'>{arr.map((elem) =>(
        <div>
          <h3>Name: {elem.name}</h3>
        <h3>Eamil: {elem.email}</h3>
        <h3>Msg: {elem.message}</h3>
        </div>
        )
        
        
      )}
      </div>
    </div>
    </>
  )
}
  

export default App;

