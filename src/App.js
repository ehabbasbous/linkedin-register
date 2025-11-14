import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import MembersPage from "./pages/MembersPage";
import ProfilePage from "./pages/ProfilePage";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage></HomePage>} />
          <Route path="/members" element={<MembersPage></MembersPage>} />
          <Route path="/profile" element={<ProfilePage></ProfilePage>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
