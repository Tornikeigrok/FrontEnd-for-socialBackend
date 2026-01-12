import { useEffect } from "react";
import MediaPage from "./components/MediaPage";
import AccountPage from "./components/AccountPage";
import { Routes, Route } from 'react-router-dom';
import HelpPage from "./components/HelpPage";

export const App = () => {
  return (
    <>
   
    <Routes>
      <Route path="/" element={<MediaPage/>}/>
      <Route path="/HelpPage" element={<HelpPage />}/>
      </Routes>
    </>
  );
};
export default App;
