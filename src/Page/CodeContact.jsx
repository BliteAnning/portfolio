
import { useNavigate } from 'react-router'

const CodeContact = () => {
    const navigate = useNavigate()
  return (
    <div className='min-h-96 justify-center items-center flex bg-gray-700 my-auto'>
        <div className='text-lg  text-white flex flex-col items-center gap-5 justify-center'>
            <p>Please contact me via email if you want to get access to the code to this project. It is private and protected by copyright</p>
            <button className='bg-purple-500 text-white px-3 hover:cursor-pointer hover:bg-purple-800 py-1 rounded-lg' onClick={()=>navigate("/")}>Go back home</button>
        </div>

        
    </div>
  )
}

export default CodeContact;

