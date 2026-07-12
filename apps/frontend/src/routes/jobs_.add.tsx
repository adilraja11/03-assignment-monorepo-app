import { api } from '#/utils/api';
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import toast from 'react-hot-toast';

export const Route = createFileRoute('/jobs_/add')({
  component: RouteComponent,
})

function RouteComponent() {
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [workplaceType, setWorkplaceType] = useState("");
  const [description, setDescription] = useState("");
  const [qualifications, setQualifications] = useState("");
  const navigate = useNavigate();

  function isEmpty(value: string) {
    return value.trim() === "";
  }

  async function handleAddJobAplication() {
    if (
      isEmpty(jobTitle) ||
      isEmpty(company) ||
      isEmpty(location) ||
      isEmpty(workplaceType) ||
      isEmpty(description) ||
      isEmpty(qualifications)
    ) {
      toast.error("Please fill in all fields first.");
      return;
    }

    try {
      const response = await api.job.$post({
        json: {
          jobTitle,
          company,
          location: `${location} (${workplaceType})`,
          description,
          qualifications
        }
      });

      const data = await response.json();
      console.log(data);
      toast.success("Job Application Added!");
      setTimeout(() => navigate({ to: '/jobs' }), 300);
    } catch (error) {
      toast.error("Error Adding Job Application, please try again");
    }
  }

  return (
    <div className="m-auto max-w-3xl mt-8">
      <h2 className="text-3xl font-bold mt-8 mb-2">Add Job Application</h2>
      <div className='grid grid-cols-2 gap-2 mb-2'>
        <fieldset className="fieldset">
          <label className="label" htmlFor="jobTitle">Job Title</label>
          <input onChange={(e) => setJobTitle(e.target.value)} type="text" id="jobTitle" className="input w-full" placeholder="Ex: Backend Engineer" />
        </fieldset>
        <fieldset className="fieldset">
          <label className="label" htmlFor="companyName">Company Name</label>
          <input onChange={(e) => setCompany(e.target.value)} type="text" id="companyName" className="input w-full" placeholder="Ex: Astra Indonesia" />
        </fieldset>
        <fieldset className="fieldset">
          <label className="label" htmlFor="location">Location</label>
          <input onChange={(e) => setLocation(e.target.value)} type="text" id="location" className="input w-full" placeholder="Ex: Jakarta" />
        </fieldset>
        <fieldset className="fieldset">
          <label className="label" htmlFor="workplaceTypes">Workplace Type</label>
          <input onChange={(e) => setWorkplaceType(e.target.value)} type="text" className="input w-full" placeholder="Pick a Workplace Type" list="workplaceTypes" />
          <datalist id="workplaceTypes">
            <option value="On-Site"></option>
            <option value="Hybrid"></option>
            <option value="Remote"></option>
          </datalist>
        </fieldset>
      </div>
      <fieldset className="fieldset mb-2">
          <label className="label" htmlFor="description">Job Description</label>
          <textarea onChange={(e) => setDescription(e.target.value)} id="description" className="textarea w-full h-24" placeholder="Enter your Job Description"></textarea>
      </fieldset>
      <fieldset className="fieldset mb-2">
          <label className="label" htmlFor="qualifications">Job Qualitications</label>
          <textarea onChange={(e) => setQualifications(e.target.value)} id="qualifications" className="textarea w-full h-24" placeholder="Enter your Job Qualitications"></textarea>
      </fieldset>
      <button onClick={handleAddJobAplication} className="btn btn-primary btn-lg w-full">Submit</button>
    </div>
  )
}
