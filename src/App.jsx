import React ,{useState} from 'react'
import { X } from 'lucide-react';


const App = () => {

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task];

    copyTask.push({title,detail})

    setTask(copyTask)

    console.log(Task)
   

    setTitle('')
    setDetail('')

  }

  const deleteNote = (idx) => {
    const copyTask= [...task];

    copyTask.splice(idx,1)
     
    setTask(copyTask)
  }

  
  return (
    <div className='h-screen lg:flex bg-black text-white ' >
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}className='flex w-1/2 lg: flexp-10 gap-4 flex-col items-start '>  
        <h1 className='text-4xl mb-2 font-bold'>Add Notes</h1>

        {/* PHEL INPUT FOR HEADING  */}
        <input 
        type="text"
        placeholder='Enter Notes Heading'
        className='px-5 w-full  font-medium outline-none py-2 border-2 rounded '
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value);
        }}
        />

        {/* DETAILED WALA INPUT */}
       <textarea
        type='text'
       className='px-5 w-full font-medium py-2 h-32 flex items-start fx-row outline-none border-2 rounded'
       placeholder='write Details Here'
       value={detail}
       onChange={(e)=>{
        setDetail(e.target.value);
       }}
       />

       <button className='w-full active:bg-gray-400 bg-white outline-none  font-medium text-black px-5 py-2 rounded'>
        Add notes
        </button>   
      
      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 mt-5 h-[90%] juststify-start items-start overflow-auto'>
          {task.map(function(elem,idx){

              return<div key={idx} className='flex justify-between flex-col item-start relative bg-cover h-52 w-40  px-4 py-9 pb-5 rounded-xl bg-[url("https://www.pngall.com/wp-content/uploads/5/Sticky-Notes-PNG-Image.png")]  text-black'>
                
                <div>
                  <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                  <p className='mt-4 leading-tight text-xs font-semibold text-gray-500'>{elem.detail}</p>
                </div>
                <button onClick= {() => {
                  deleteNote(idx)
                }}className='w-full bg-red-600 text-white py-2 text-xs rounded font-bold cursor-pointer active:scale-95'>Delete</button>
              </div>
              
          })}
          
         
        </div>
      </div>
    </div>
  )
}

export default App