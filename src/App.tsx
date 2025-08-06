import React from "react";
import { Provider } from "react-redux";
import { ConfigProvider } from "antd";
import { store } from "./store/store";
import Dashboard from "./components/Dashboard/Dashboard";
import "./App.css";

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#1890ff",
          },
        }}
      >
        <Dashboard />
      </ConfigProvider>
    </Provider>
  );
};

export default App;
