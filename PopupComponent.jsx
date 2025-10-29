import React, { useEffect, useState } from "react";
import {
  DetailsList,
  DetailsListLayoutMode,
  PrimaryButton,
  DefaultButton,
} from "@fluentui/react";

function getPopupData() {
  try {
    const query = new URLSearchParams(window.location.search);
    const data = query.get("data");
    if (data) {
      return JSON.parse(decodeURIComponent(data));
    }
  } catch (e) {
    console.error("Failed to parse popup data", e);
  }
  return {};
}

const popupData = getPopupData();

export default function PopupApp() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    console.log("📦 PopupData received:", popupData);
    if (popupData.records && Array.isArray(popupData.records)) {
      setRecords(popupData.records);
    }
  }, []);

  const handleSelect = (item) => {
    console.log("Returning item to CRM:", item);
    try {
      localStorage.setItem("popupResult", JSON.stringify({ selectedRow: item }));
    } catch (e) {
      console.error("❌ Failed to save popupResult:", e);
    }
        


    const dataToSend = {
      source: "react-popup-form-submit", // identifier
      payload: { selectedRow: item },
    };

    // ✅ Send message to CRM form
    if (window.opener) {
      window.opener.postMessage(
        dataToSend,
        "https://orge949e53c.crm8.dynamics.com" // your CRM domain
      );
    } else if (window.parent) {
      window.parent.postMessage(
        dataToSend,
        "https://orge949e53c.crm8.dynamics.com"
      );
    }

    // ✅ Close popup after short delay
    setTimeout(() => {
      if (
        parent &&
        parent.Xrm &&
        parent.Xrm.Navigation &&
        typeof parent.Xrm.Navigation.close === "function"
      ) {
        parent.Xrm.Navigation.close();
      } else {
        window.close();
      }
    }, 500);
  };

  const handleCancel = () => {
    if (
      parent &&
      parent.Xrm &&
      parent.Xrm.Navigation &&
      typeof parent.Xrm.Navigation.close === "function"
    ) {
      parent.Xrm.Navigation.close();
    } else {
      window.close();
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Select an Email for: {popupData.searchName}</h3>
      {records.length === 0 ? (
        <p>No records available.</p>
      ) : (
        <DetailsList
          items={records}
          layoutMode={DetailsListLayoutMode.fixedColumns}
          columns={[
            {
              key: "name",
              name: "Name",
              fieldName: "cr9e5_personname",
              minWidth: 150,
            },
            {
              key: "email",
              name: "Email",
              fieldName: "cr9e5_personemail",
              minWidth: 250,
            },
            {
              key: "action",
              name: "Select",
              minWidth: 100,
              onRender: (item) => (
                <PrimaryButton
                  onClick={() => handleSelect(item)}
                  text="Select"
                />
              ),
            },
          ]}
        />
      )}
      <div style={{ marginTop: 15 }}>
        <DefaultButton onClick={handleCancel} text="Cancel" />
      </div>
    </div>
  );
}
