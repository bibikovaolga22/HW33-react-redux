import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import User from "./components/user";
import UserForm from "./components/userForm";

function App() {
  return (
    <Provider store={store}>
      <div style={{ padding: "20px" }}>
        <h1>Redux User App</h1>
        <User />
        <hr />
        <UserForm />
      </div>
    </Provider>
  );
}

export default App;
