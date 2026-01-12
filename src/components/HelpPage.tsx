import { Link } from "react-router-dom";
export const HelpPage = () => {
  return (
    <div>
        <header>
        <div className="bg-black text-white flex justify-between items-center px-6 py-4 shadow-md">
            <Link to={"/"}>
          <span className="text-xl font-semibold tracking-wide">To;Media</span>
          </Link>
          <ul className="flex items-center gap-6">
            <Link to={"/HelpPage"}>
            <li className="border border-gray-200 p-1 rounded flex items-center gap-1 text-sm font-medium hover:text-gray-300 transition cursor-pointer">
              Help <i className="fa-regular fa-circle-question" />
            </li>
            </Link>
            
          </ul>
        </div>
      </header>
      <main className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded shadow">
        <h2 className="text-lg font-semibold mb-2">About Authentication</h2>
        <p className="mb-2 text-gray-700">
          Authentication is required to ensure that only authorized users can perform certain actions, such as removing all posts. Only users who know the special code can gain this control. Being authorized gives you access to these and other management features to keep the platform secure.
        </p>
      </main>
    </div>
  )
}
export default HelpPage;
