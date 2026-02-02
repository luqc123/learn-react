import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import Compensator from "./Components/Compensator";
import PatientCard from "./Components/PatientCard";
import ComponentWithChildren from "./Components/ComponentWithChildren";
import SimpleButton from "./Components/SimpleButton";
import SimpleStateComponent from "./Components/ComponentWithState";
import SimpleCanvas from "./Components/SimpleComponentUseRef";
import Status from "./Components/Status";
import {Provider} from "react-redux";
import {store} from "./store";

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
      <>
          <Provider store={store}>
              <Status />
          </Provider>
      </>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
