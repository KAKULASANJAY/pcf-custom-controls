import React from "react";
import PopupComponent from "./PopupComponent/PopupComponent";

function App() {
    const data = JSON.parse(localStorage.getItem("popupData") || "[]");
    return (
        <>
            <PopupComponent contacts={data}  />
        </>
    );
}

export default App;
