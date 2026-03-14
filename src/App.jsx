import "./App.css";
import Navbar from "./components/NavBar";

import Body from "./components/Body";

import {
  BrowserRouter,
  createBrowserRouter,
  Routes,
  Route,
} from "react-router";
import Login from "./components/Login";
import Profile from "./components/Profile";
import CartProvider from "./contexts/cartContext";
import appStore from "./utils/appStore";
import { Provider } from "react-redux";
import Feed from "./components/Feed";
import Error from "./components/Error";
import Connections from "./components/Connection";
import ConnectionRequests from "./components/ConnectionRequests";

function App() {
  return (
    <>
      <BrowserRouter basename="/">
        <Provider store={appStore}>
          <Routes>
            <Route path="/" element={<Body />}>
              <Route path="/" element={<Feed />}></Route>
              <Route path="/login" element={<Login></Login>}></Route>
              <Route path="/profile" element={<Profile></Profile>}></Route>
              <Route path="/connections" element={<Connections />}></Route>
              <Route
                path="/requests"
                element={<ConnectionRequests></ConnectionRequests>}
              ></Route>
              <Route path="/error" element={<Error />}></Route>
            </Route>
          </Routes>
        </Provider>
      </BrowserRouter>
    </>
  );
}

export default App;
