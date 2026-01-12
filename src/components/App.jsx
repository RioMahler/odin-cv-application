import { useState } from "react";
import Input from "./Input";
import Output from "./Output";
import "../styles/style.css";

export default function App() {
  const [isSubmit, setIsSubmit] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    dateOfBirth: "",
    companyName: "",
    positionTitle: "",
    responsibilities: "",
    companyStartDate: "",
    companyEndDate: "",
    schoolName: "",
    studyTitle: "",
    educationStartDate: "",
    educationEndDate: "",
  });

  function handleSubmit(e) {
    e.preventDefault();
    setIsSubmit((prev) => !prev);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  if (isSubmit) {
    return (
      <form id="cv" onSubmit={handleSubmit}>
        <h2>Personal Information</h2>
        <div>
          <Output label="First Name" value={formData.firstName} />
          <Output label="Last Name" value={formData.lastName} />
          <Output label="E-Mail" value={formData.email} />
          <Output label="Phone Number" value={formData.phone} />
          <Output label="Adress" value={formData.address} />
          <Output label="City" value={formData.city} />
          <Output label="Date of Birth" value={formData.dateOfBirth} />
        </div>
        <h2>Work Experience</h2>
        <div>
          <Output label="Company Name" value={formData.companyName} />
          <Output label="Position Title" value={formData.positionTitle} />
          <Output
            label="Main responsibilities of your job"
            value={formData.responsibilities}
          />
          <Output label="Start Date" value={formData.companyStartDate} />
          <Output label="End Date" value={formData.companyEndDate} />
        </div>
        <h2>Education</h2>
        <div>
          <Output label="School Name" value={formData.schoolName} />
          <Output label="Title of Study" value={formData.studyTitle} />
          <Output label="Start Date" value={formData.educationStartDate} />
          <Output label="End Date" value={formData.educationEndDate} />
        </div>
        <button type="submit">Edit</button>
      </form>
    );
  }
  return (
    <form id="cv" onSubmit={handleSubmit}>
      <h2>Personal Information</h2>
      <div>
        <Input
          label="First Name"
          name="firstName"
          onChange={handleChange}
          value={formData.firstName}
        />
        <Input
          label="Last Name"
          name="lastName"
          onChange={handleChange}
          value={formData.lastName}
        />
        <Input
          type="email"
          label="E-Mail"
          name="email"
          onChange={handleChange}
          value={formData.email}
        />
        <Input
          type="tel"
          label="Phone Number"
          name="phone"
          onChange={handleChange}
          value={formData.phone}
        />
        <Input
          label="Address"
          name="address"
          onChange={handleChange}
          value={formData.address}
        />
        <Input
          label="City"
          name="city"
          onChange={handleChange}
          value={formData.city}
        />
        <Input
          type="date"
          label="Date of Birth"
          name="dateOfBirth"
          onChange={handleChange}
          value={formData.dateOfBirth}
        />
      </div>
      <h2>Work Experience</h2>
      <div>
        <Input
          label="Company Name"
          name="companyName"
          onChange={handleChange}
          value={formData.companyName}
        />
        <Input
          label="Position Title"
          name="positionTitle"
          onChange={handleChange}
          value={formData.positionTitle}
        />
        <Input
          label="Main responsibilities of your job"
          name="responsibilities"
          onChange={handleChange}
          value={formData.responsibilities}
        />
        <Input
          type="date"
          label="Start Date"
          name="companyStartDate"
          onChange={handleChange}
          value={formData.companyStartDate}
        />
        <Input
          type="date"
          label="End Date"
          name="companyEndDate"
          onChange={handleChange}
          value={formData.companyEndDate}
        />
      </div>
      <h2>Education</h2>
      <div>
        <Input
          label="School Name"
          name="schoolName"
          onChange={handleChange}
          value={formData.schoolName}
        />
        <Input
          label="Title of Study"
          name="studyTitle"
          onChange={handleChange}
          value={formData.studyTitle}
        />
        <Input
          type="date"
          label="Start Date"
          name="educationStartDate"
          onChange={handleChange}
          value={formData.educationStartDate}
        />
        <Input
          type="date"
          label="End Date"
          name="educationEndDate"
          onChange={handleChange}
          value={formData.educationEndDate}
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}
