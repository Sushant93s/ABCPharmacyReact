import React, { useState } from "react";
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

const addButtonStyle = {
    background: "#146bab",
    border: "1px solid #0856a4",
    padding: "6px 10px",
    color: "#fff",
    fontSize: "16px"
}

const AddMedicine = ({ onSuccess }) => {
    const [form, setForm] = useState({
        medicineName: "",
        notes: "",
        expiryDate: "",
        quantity: "",
        price: "",
        brand: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        try {
            const res = await axios.post("https://localhost:7267/api/Medicine/Add", form);
            //alert("Medicine Added ✅");
            if (res.data.statusCode === 300) {
                alert(res.data.message);
                return;
            }
            onSuccess(); // refresh list
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <h2>Add Medicine</h2>

            <input style={formControlStyle} className="form-control" name="medicineName" placeholder="MedicineName" onChange={handleChange} />
            <input style={formControlStyle} className="form-control" name="brand" placeholder="Brand" onChange={handleChange} />
            <input style={formControlStyle} className="form-control" type="date" name="expiryDate" onChange={handleChange} />
            <input style={formControlStyle} className="form-control" type="number" name="quantity" placeholder="Quantity" onChange={handleChange} />
            <input style={formControlStyle} className="form-control" type="number" name="price" placeholder="Price" onChange={handleChange} />
            <textarea style={formControlStyle} className="form-control" name="notes" placeholder="Notes" onChange={handleChange}></textarea>

            <br />
            <button style={addButtonStyle} onClick={handleSubmit}>Add</button>
        </div>
    );
};

export default AddMedicine;