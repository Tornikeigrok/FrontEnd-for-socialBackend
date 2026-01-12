import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MediaPage from "./MediaPage";
export const AccountPage = () => {
 const [values, setValue] = useState<rule[]>([]);
 useEffect(()=>{
    const check = async()=>{
        try {
            const res = await fetch('http://localhost:5050/posts');
            const data = await res.json();
            setValue(data);
            
        } catch (error) {
            console.error(error)
        }
    }
    check();
    }, [])
    interface rule {
        id: number,
        message: string,
        date: string,
        publisher: string
    }
    
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header>
        <div className="bg-black text-white flex justify-between items-center px-6 py-4 shadow-md">
          <Link to={"/"}>
            <span className="text-xl font-semibold tracking-wide hover:text-blue-300 transition">To;Media</span>
          </Link>
          <ul className="flex items-center gap-6">
            <Link to={"/AccountPage"}>
              <li>
                <i className="border rounded-full border-gray-300 hover:bg-gray-700 p-3 fa-solid fa-user hover:cursor-pointer transition" />
              </li>
            </Link>
            <Link to={"/HelpPage"}>
            <li className="border border-gray-200 p-1 rounded flex items-center gap-1 text-sm font-medium hover:text-gray-300 transition cursor-pointer">
              Help <i className="fa-regular fa-circle-question" />
            </li>
            </Link>
          </ul>
        </div>
      </header>
      <main className="flex flex-col items-center w-full px-2 py-8 grow">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Posts</h2>
        <div className="w-full max-w-2xl flex flex-col gap-6">
          {values.length === 0 ? (
            <div className="text-gray-400 text-center text-lg mt-12">No posts found.</div>
          ) : (
            values.map((el) => (
              <div
                className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-6 flex flex-col gap-3"
                key={el.id}
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-blue-700">{el.publisher}</span>
                  <div className="flex gap-4 text-xs text-gray-500">
                    <span>ID: {el.id}</span>
                    <span>Date: {el.date}</span>
                  </div>
                </div>
                <span className="text-gray-700 text-base break-words">{el.message}</span>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  )
}
export default AccountPage;
