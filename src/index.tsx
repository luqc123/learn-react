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

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
      <>
        <Compensator />
        <PatientCard name="John Doe" onPatientSelect={(name) => console.log(name)} />
          <ComponentWithChildren title="hello,my children">
              <p>This is children content.</p>
          </ComponentWithChildren>
          <SimpleButton title="Click Me" onClick={() => alert("Button Clicked!")} />
          <SimpleStateComponent/>
          <SimpleCanvas/>
      </>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
