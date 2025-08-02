import { useState } from "react";
import "./App.scss";
import { Tabs } from "./components/tabs/Tabs";

const ITEMS = [
    { title: "Tab 1", content: <div>Content 1</div> },
    { title: "Tab 2", content: <div>Content 2</div> },
    { title: "Tab 3", content: <div>Content 3</div> },
    { title: "Tab 4", content: <div>Content 4</div> },
    { title: "Tab 5", content: <div>Content 5</div> },
    { title: "Tab 6", content: <div>Content 6</div> },
    { title: "Tab 7", content: <div>Content 7</div> },
];

function App() {
    const [items1, setItems1] = useState(ITEMS);
    const [items2, setItems2] = useState(ITEMS);
    return (
        <div className="app">
            <Tabs
                items={items1}
                setItems={setItems1}
                activeTab={1}
                style="bookmarklet"
            />
            <Tabs
                items={items2}
                setItems={setItems2}
                activeTab={1}
                style="switcher"
            />
        </div>
    );
}

export default App;
