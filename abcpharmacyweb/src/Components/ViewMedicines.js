import React, { useEffect, useState } from "react";
import axios from "axios";

const formControlStyle = {
    padding: "5px",
    //display: "flex",
    width: "220px",
    marginBottom: "5px",
    flexDirection: "column",
    display: "inline-flex",
    marginRight: "7px",
    lineHeight: "18px"
}

const MedicineList = ({ refresh }) => {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");

  const fetchMedicines = async () => {
    try {
      const res = await axios.get("https://localhost:7267/api/Medicine/GetAll");
      setMedicines(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, [refresh]);

  const getRowStyle = (med) => {
    const expiry = new Date(med.expiryDate);
    const today = new Date();
    const diffDays = (expiry - today) / (1000 * 60 * 60 * 24);

    if (diffDays < 30) {
      return { backgroundColor: "red", color: "white" };
    }

    if (med.quantity < 10) {
      return { backgroundColor: "yellow" };
    }

    return {};
  };

  const filteredData = medicines.filter(m =>
      search !== "" ?  m.medicineName?.toLowerCase().includes(search.toLowerCase()) : medicines
  );

  return (
    <div>
      <h2>Medicine List</h2>

      <input style={formControlStyle}
        type="text"
        placeholder="Search by name..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <table border="1">
        <thead>
          <tr>
            <th>Sr.No</th>
            <th>Name</th>
            <th>Expiry</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Brand</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((med, index) => (
            <tr key={med.id} style={getRowStyle(med)}>
              <td>{index+1}</td>
              <td>{med.medicineName}</td>
              <td>{new Date(med.expiryDate).toLocaleDateString()}</td>
              <td>{med.quantity}</td>
              <td>{med.price.toFixed(2)}</td>
              <td>{med.brand}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MedicineList;