import { ButtonComponent } from "./components/ButtonComponent";
import ListGroup from "./components/ListGroup";
import { Alert } from "./components/Alert";
import { useState } from "react";
function myApp() {
  const items: string[] = [
    "New York",
    "San Francisco",
    "Tokyo",
    "London",
    "Paris",
  ];

  const onSelectItem = (item: string) => {
    console.log(item);
  };
  const [isShowAlert, setShowAlert] = useState(false);
  return (
    <div>
      {/* <ListGroup items={items} heading="Cities" onSelectItem={onSelectItem} /> */}
      {/* <hr /> */}
      {isShowAlert && (
        <Alert onClose={() => setShowAlert(false)}>My alert</Alert>
      )}
      <ButtonComponent Children="Submit" onClick={() => setShowAlert(true)} />
    </div>
  );
}
export default myApp;
