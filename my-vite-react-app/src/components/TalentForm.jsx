import React, { useState } from "react";
import "./TalentForm.css";

const TalentForm = () => {
    // Fixed typos: fromData -> formData, setData -> setFormData
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        email: "",
        talent: "" 
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData, // Now correctly matches the state variable name
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation for the talent selection
        if (!formData.talent || formData.talent === "disabled") {
            alert("Please select talent before submitting!");
            return;
        }

        console.log("Form Data Submitted: ", formData);

        // Reset form
        setFormData({
            name: "",
            age: "",
            email: "",
            talent: ""
        });
    };

    return (
        <div className="form-container">
            <div className="form-card">
                <h1>Talent Form for PUPBC</h1>
                <p>Fill out the details below if you're interested</p>
                <form onSubmit={handleSubmit}>
                    {/* Name Input Field */}
                    <div className="form-field">
                        <label htmlFor="name">Name:</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Age Input Field */}
                    <div className="form-field">
                        <label htmlFor="age">Age:</label>
                        <input
                            type="number"
                            id="age"
                            name="age"
                            placeholder="Enter your age"
                            value={formData.age}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Email Input Field */}
                    <div className="form-field">
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter your email address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Talent Selection Field */}
                    <div className="form-field">
                        <label htmlFor="talent">Talent:</label>
                        <select
                            id="talent"
                            name="talent"
                            value={formData.talent}
                            onChange={handleChange}
                            required
                        >
                            <option value="disabled">-- Select Your Talent --</option>
                            <option value="singing">Singing</option>
                            <option value="dancing">Dancing</option>
                            <option value="acting">Acting</option>
                            <option value="comedy">Comedy</option>
                            <option value="magic">Magic</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="submit-button">
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TalentForm;