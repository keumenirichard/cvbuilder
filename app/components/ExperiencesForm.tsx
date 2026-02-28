import { Experience } from "@/type";
import { Plus } from "lucide-react";
import React, { useState } from "react";
type Props = {
  experience: Experience[];
  setExperience: (experience: Experience[]) => void;
};
const ExperiencesForm: React.FC<Props> = ({ experience, setExperience }) => {
  const [newExperience, setNewExperience] = useState<Experience>({
    jobTitle: "",
    companyName: "",
    startDate: "",
    endDate: "",
    description: "",
  });
  const handleAddExperience = () => {
    setExperience([...experience, newExperience]);
    setNewExperience({
      jobTitle: "",
      companyName: "",
      startDate: "",
      endDate: "",
      description: "",
    });
  };
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLAreaElement>,
    fied: keyof Experience,
  ) => {
    setNewExperience({ ...newExperience, [fied]: e.target.value });
  };
  return (
    <div>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between">
          <input
            type="text"
            placeholder="Nom du job"
            value={newExperience.jobTitle}
            onChange={(e) => handleChange(e, "jobTitle")}
            className="input input-bordered w-full"
          />
          <input
            type="text"
            placeholder="Nom de l'entreprise"
            value={newExperience.companyName}
            onChange={(e) => handleChange(e, "companyName")}
            className="input input-bordered w-full ml-4"
          />
        </div>
        <div className="flex justify-between">
          <input
            type="text"
            onFocus={(e) => (e.target.type = "date")}
            onBlur={(e) => {
              if (!e.target.value) e.target.type = "date";
            }}
            placeholder="Date de début"
            value={newExperience.startDate}
            onChange={(e) => handleChange(e, "startDate")}
            className="input input-bordered w-full"
          />
          <input
            type="text"
            onFocus={(e) => (e.target.type = "date")}
            onBlur={(e) => {
              if (!e.target.value) e.target.type = "date";
            }}
            placeholder="Date de fin"
            value={newExperience.endDate}
            onChange={(e) => handleChange(e, "endDate")}
            className="input input-bordered w-full ml-4"
          />
        </div>
        <textarea
          placeholder="Description"
          value={newExperience.description}
          onChange={(e) => handleChange(e, "description")}
          className="input input-bordered  w-full"
        ></textarea>
      </div>
      <button onClick={handleAddExperience} className="btn btn-primary mt-4">
        Ajouter
        <Plus className="m-4 " />
      </button>
    </div>
  );
};

export default ExperiencesForm;
