import { Outlet } from "react-router-dom";
import Logout from "../../components/page_components/Logout";
import ProfileMenu from "../../components/page_components/ProfileMenu";
// import ChatRooms from "../../components/page_components/ChatRooms";
// import ChatLog from "../../components/page_components/ChatLog";

type ProfileMenuProps = {
  name: string;
  username: string;
  image?: string | null;
};

export default function Main() {
  const userData = localStorage.getItem("user");

  if (!userData) {
    console.error("Error: user data is empty");
    return;
  }

  const user = JSON.parse(userData);

  const profileData: ProfileMenuProps = {
    name: user.name,
    username: user.username,
    image: user.image || null,
  };
  return (
    <main className="container-fluid vh-100 bg-body text-body p-0">
      <div className="row g-0 h-100">
        {/* Left Sidebar */}
        <aside className="col-12 col-md-4 col-lg-3 border-end h-100 d-flex flex-column">
          {/* Sidebar Header */}
          <div className="d-flex align-items-center justify-content-between p-3 border-bottom">
            <ProfileMenu {...profileData} />
          </div>

          {/* Chat Room List */}
          <div className="flex-grow-1 overflow-auto p-3">
            {/* Later replace with <ChatRooms /> */}
            <div className="list-group">
              <button className="list-group-item list-group-item-action active">
                General Chat
              </button>
              <button className="list-group-item list-group-item-action">
                Support Room
              </button>
              <button className="list-group-item list-group-item-action">
                Project Team
              </button>
            </div>
          </div>
        </aside>

        {/* Right Chat Area */}
        <section className="col h-100 d-flex flex-column">
          {/* Top Header */}
          <header className="d-flex align-items-center justify-content-between p-3 border-bottom">
            <div>
              <h5 className="mb-0">General Chat</h5>
              <small className="text-secondary">3 members online</small>
            </div>

            <Logout />
          </header>

          {/* Chat Log */}
          <div className="flex-grow-1 overflow-auto p-3">
            <Outlet/>
          </div>

          {/* Message Input */}
          <footer className="p-3 border-top">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Type a message..."
              />
              <button className="btn btn-primary" type="button">
                Send
              </button>
            </div>
          </footer>
        </section>
      </div>
    </main>
  );
}
