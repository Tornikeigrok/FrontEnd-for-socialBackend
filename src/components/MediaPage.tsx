import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AccountPage from "./AccountPage";

export const MediaPage = () => {
   
    const [PUBLISHER, setPublisher] = useState("");
    const [ID, setId] = useState("");
    const [DATE, setDate] = useState("");
    const [MSG, setMsg] = useState("");
    const [posted, setPosted] = useState(false);
    const [showPost, setShowPost] = useState<rule[]>([]);
    const [admin, setAdmin] = useState(false);
    const [blurPage, setBlurPage] = useState(false);
    const [code, setCode] = useState("");
    const [correctCode, setCorrectCode] = useState(false);
    const [clicked, setClicked] = useState(false);
    const [editId, setEditId] = useState("");
    const [editMsg, setEditMsg] = useState("");
  
    
      const fadeout = ()=>{
        if(admin){
         const timer = setTimeout(()=>{ setAdmin(false);
            setBlurPage(false);}, 1000);
            return ()=> clearTimeout(timer);
        }

    }
 
    
  //sends POST request to add a post
        const request = async(userPost: rule)=>{
            try {
                const res = await fetch('https://socialbackend-1-gxhz.onrender.com/posts', {
                    method:'POST',
                    headers: {"Content-Type": "application/json"},
                    body:JSON.stringify({
                        publisher: userPost.publisher, id: userPost.id, date: userPost.date, message:userPost.message, 
                })
                });
                    if(!res.ok){console.log('Error while fetching/');}
                   //const data = await res.json(); 
                   setPosted(true);  
            } catch (error) {
                console.error(error);
            }
        }
        //DDisplay/remove confirmation message that post has been added
        useEffect(()=>{
           if(posted){
            const timer = setTimeout(()=> {setPosted(false)}, 2000);
            return ()=> clearTimeout(timer);
           }
         
        }, [posted])
       //display all current posts
        useEffect(()=>{
        const again = async()=>{
            try {
                const res = await fetch('https://socialbackend-1-gxhz.onrender.com/posts');
                const data = await res.json();
                setShowPost(data);
            } catch (error) {
                console.error(error)
            }
        }
        again();
         }, [])

    interface rule {
        publisher: string,
        id: string,
        date: string,
        message: string
    }

    //Fetch to delete a post
        const deletePost = async(userInputId: deleteRule)=>{
            try {
              const res = await fetch(`https://socialbackend-1-gxhz.onrender.com/delete/${userInputId.postId}`, {
                    method:'DELETE'
              })
              const data = await res.json();
              setShowPost(data.filter((el)=> el.id !== data.id));
            } catch (error) {
                console.error(error);
            }
        }
    interface deleteRule{
        postId: string
    }

    //Send request to update a post
    const updatePost = async(postID, replaceWithThis)=>{
        try {
            const res = await fetch(`https://socialbackend-1-gxhz.onrender.com/update/${postID}/${replaceWithThis}`, {
                method:"PATCH",
                body: JSON.stringify({message: replaceWithThis})
            });
        } catch (error) {
            console.error(error);
        }
    }

    //Checks for code validation
    const validation = async(code)=>{
        try {
            const res = await fetch('https://socialbackend-1-gxhz.onrender.com/register', {
                method:"POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    code: code
                })
            })
            const data = await res.json();
            if(data.success){
                setCorrectCode(true);
                setClicked(true);
            }
            else{
                setCorrectCode(false);
                setClicked(true);
            }
            
        } catch (error) {
            console.error(error);
        }
    }
interface codeRule{
    codeOfUser: string
}

  return (
    <div className={`min-h-screen flex flex-col bg-gray-50`}>
        <div className={`transition duration-300 ${blurPage ? "blur-sm pointer-events-none" : "blur-none"}` }>
      <header>
        <div className="bg-black text-white flex justify-between items-center px-6 py-4 shadow-md">
          <span className="text-xl font-semibold tracking-wide">To;Media</span>
          <ul className="flex items-center gap-6">
            
            <Link to={"/HelpPage"}>
            <li className="border border-gray-200 p-1 rounded flex items-center gap-1 text-sm font-medium hover:text-gray-300 transition cursor-pointer">
              Help <i className="fa-regular fa-circle-question" />
            </li>
            </Link>
            <li onClick={()=> {
                setAdmin(true),
                setBlurPage(true)
            } }className="border border-gray-200 p-1 rounded hover:cursor-pointer hover:bg-gray-700">Get Authd.
            </li>
          </ul>
        </div>
      </header>
      <div className="flex flex-col md:flex-row m-2 grow min-h-0 gap-4 max-w-5xl mx-auto w-full">
        <aside className="bg-white border border-gray-200 rounded-xl shadow-md w-full md:w-1/3 flex flex-col items-center p-6 mb-4 md:mb-0">
          <span className="mt-2 mb-4 text-lg font-semibold text-gray-800">Create a post</span>
          <form onSubmit={(e)=>  {
  e.preventDefault();
  const tempId = Date.now().toString();
  const todaysDate = new Date().toLocaleDateString();
  const singleObj={publisher: PUBLISHER, id: tempId, date:todaysDate, message:MSG};
  request(singleObj);
  setShowPost([...showPost, singleObj]);
  setPublisher("");
  setId("");
  setDate("");
  setMsg("");
}} className="flex flex-col w-full gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-gray-600">Label your post by your name for later lookup</span>
              <input value={PUBLISHER} required onChange={(e)=> setPublisher(e.target.value)} className="border border-gray-300 rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-400 transition" type="text" placeholder="Full name"/>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-gray-600">Give your post an ID (1-9) (Optional)</span>
              <input value={ID}  onChange={(e)=> setId(e.target.value.trim())} className="border border-gray-300 rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-400 transition" type="text" placeholder="ID"/>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-gray-600">Enter Date of creation (Optional)</span>
              <input value={DATE}  onChange={(e)=> setDate(e.target.value.trim())} className="border border-gray-300 rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-400 transition" type="text" placeholder="Date"/>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-gray-600">Share your thoughts with people</span>
              <textarea  value={MSG} required onChange={(e)=> setMsg(e.target.value)} className="resize-none border border-gray-300 rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-400 transition min-h-[80px]" placeholder="Message"></textarea>
            </div>
            <button className="bg-blue-600 text-white font-semibold rounded-lg py-2 mt-2 hover:bg-blue-700 transition w-full shadow-sm" type="submit">Post</button>
            <span className={`${posted ? "opacity-100" : "opacity-0"} transition-opacity duration-200 text-center text-green-600 font-medium mt-2`}>Your Post has been shared!</span>
          </form>
          <footer className="bg-gray-100 rounded-lg mt-6 p-3 w-full text-xs text-gray-500 text-center">
            Please fill out all the required fields. Date and ID are helpful, though optional, it could be helpful for later lookups. Please pay attention to types of answers you put in your answer fields.
          </footer>
        </aside>
        <main className="bg-white border border-gray-200 rounded-xl shadow-md w-full md:w-2/3 relative flex flex-col p-6">
          <span className="flex justify-center font-bold text-lg text-gray-800 mb-4">Shared Posts</span>
          <section className="w-full max-w-2xl mx-auto">
            <span className={`${showPost.length === 0 ? "block" : "hidden"} absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 text-gray-400 text-lg`}>No Posts Shared</span>
            <div className="flex flex-col gap-4">
              {showPost.map((el) => (
                <div className="p-4 border border-gray-200 rounded-lg shadow-sm bg-gray-50 hover:shadow-md transition" key={el.id}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-blue-700">{el.publisher}</span>
                    <div className="flex gap-4 text-xs text-gray-500">
                      <span>Date: {new Date().toLocaleDateString()}</span>
                      <span>ID: {el.id}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-end">
                    {editId === el.id ? (
  <div className="flex flex-col gap-2 w-full max-w-[70%]">
    <textarea
      className="resize-none outline-none border border-blue-400 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 transition w-full min-h-[60px] text-base bg-white shadow"
      value={editMsg}
      onChange={(e) => setEditMsg(e.target.value)}
      autoFocus
    />
    <div className="flex items-center gap-4 mt-1">
      <button
        onClick={async () => {
          await updatePost(el.id, editMsg);
          setShowPost(showPost.map(post =>
            post.id === el.id ? { ...post, message: editMsg } : post
          ));
          setEditId("");
          setEditMsg("");
        }}
        type="button"
        className="flex items-center justify-center w-9 h-9 bg-green-100 hover:bg-green-200 rounded-full shadow transition"
        title="Save"
      >
        <i className="fa-solid fa-check text-2xl text-green-600"></i>
      </button>
      <button
        onClick={() => {
          setEditId("");
          setEditMsg("");
        }}
        type="button"
        className="flex items-center justify-center w-9 h-9 bg-red-100 hover:bg-red-200 rounded-full shadow transition"
        title="Cancel"
      >
        <i className="fa-solid fa-xmark text-2xl text-red-600"></i>
      </button>
    </div>
  </div>
) : (
  <span className="text-gray-700 text-base break-words max-w-[70%]">{el.message}</span>
)}
                    <div className="flex gap-1 items-center">
                    <span  onClick={()=>deletePost({postId: String(el.id)})} className={`${correctCode ? "block" : "hidden"} text-xs text-red-500 hover:text-red-700 hover:scale-110 transition duration-200 rounded-full p-2 cursor-pointer`}><i className="fa-regular fa-trash-can"></i></span>
                    <span onClick={()=> {
                         setEditId(el.id),
                         setEditMsg(el.message)
                    }} className={`${correctCode ? "block" : "hidden"} hover:scale-105 hover:cursor-pointer`}><i className="fa-solid fa-wand-magic-sparkles"></i></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
      </div>
     <section className={`${correctCode ? fadeout(): ""} fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 transition-opacity duration-300 ${admin ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm flex flex-col gap-6 border border-gray-200 relative">
          <div className="flex justify-between items-center mb-2">
            <span className="text-lg font-semibold tracking-wide">Admin Authentication</span>
            <button
              onClick={() => {
                setAdmin(false);
                setBlurPage(false);
              }}
              className="text-gray-400 hover:text-gray-700 transition-colors p-2 rounded-full focus:outline-none"
              aria-label="Close auth window"
            >
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>
          <form onSubmit={(e)=> {e.preventDefault(); validation(code)}} className="flex flex-col gap-4 items-center w-full">
            <span className="text-gray-600 text-sm text-center">Enter the admin code to access restricted actions.</span>
            <input required onChange={(e)=> setCode(e.target.value)} className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-400 outline-none transition" type="text" placeholder="Admin Code" />
            <button  className="bg-blue-600 text-white font-semibold rounded-lg py-2 w-full hover:bg-blue-700 transition shadow" type="submit">Authenticate</button>
            <div className={`${clicked ? "block" : "hidden"} min-h-[28px] mt-2 text-center`}>
                {correctCode ? (
                  <span className="text-green-600 font-semibold">Authenticated!</span>
                ) : (
                  <span className="text-red-600 font-semibold">Invalid code, Cannot be authenticated</span>
                )}
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
export default MediaPage;