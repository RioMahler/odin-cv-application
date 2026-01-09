import { useState } from "react";
import Input from "./Input";

export default function App() {
  const [isSubmit, setIsSubmit] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setIsSubmit((prev) => !prev);
  }

  if (isSubmit) {
    return (
      <form id="cv" onSubmit={handleSubmit}>
        <h2>Person</h2>
        <Input label="First Name" title="first-name" />
        <Input label="Last Name" title="last-name" />
        <Input type="email" label="E-Mail" title="e-mail" />
        <Input type="tel" label="Phone Number" title="phone-number" />
        <Input label="Adress" title="adress" />
        <Input label="City" title="city" />
        <Input label="Date of Birth" title="date-of-birth" />
        <h2>Work Experience</h2>
        <Input label="Company Name" title="company-name" />
        <Input label="Position Title" title="position-title" />
        <Input
          label="Main responsibilities of your job"
          title="main-responibilities"
        />
        <Input type="date" label="Start Date" title="start-date-company" />
        <Input type="date" label="End Date" title="end-date-company" />
        <h2>Education</h2>
        <Input label="School Name" title="school-name" />
        <Input label="Title of Study" title="study-title" />

        <Input type="date" label="Start Date" title="start-date-education" />
        <Input type="date" label="End Date" title="end-date-education" />
        <button type="submit">Submit</button>
      </form>
    );
  }
  return (
    <form id="cv" onSubmit={handleSubmit}>
      <h2>Personal Information</h2>
      <Input label="First Name" title="first-name" />
      <Input label="Last Name" title="last-name" />
      <Input type="email" label="E-Mail" title="e-mail" />
      <Input type="tel" label="Phone Number" title="phone-number" />
      <Input label="Adress" title="adress" />
      <Input label="City" title="city" />
      <Input label="Date of Birth" title="date-of-birth" />
      <h2>Work Experience</h2>
      <Input label="Company Name" title="company-name" />
      <Input label="Position Title" title="position-title" />
      <Input
        label="Main responsibilities of your job"
        title="main-responibilities"
      />
      <Input type="date" label="Start Date" title="start-date-company" />
      <Input type="date" label="End Date" title="end-date-company" />
      <h2>Education</h2>
      <Input label="School Name" title="school-name" />
      <Input label="Title of Study" title="study-title" />

      <Input type="date" label="Start Date" title="start-date-education" />
      <Input type="date" label="End Date" title="end-date-education" />
      <button type="submit">Submit</button>
    </form>
  );
}
