import React, { useRef, useState } from "react";
import MedicineList from "./Components/ViewMedicines";
import AddMedicine from "./Components/Medicine";

function App() {
    const listRef = useRef();
    const [refresh, setRefresh] = useState(false);
    const reload = () => {
        setRefresh(prev => !prev); // toggle
    };

    return (
        <div style={{ padding: "10px" }}>
            <AddMedicine onSuccess={reload} />
            <MedicineList refresh={refresh} />
        </div>
    );
}

export default App;