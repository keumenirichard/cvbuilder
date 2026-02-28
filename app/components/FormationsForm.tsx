import { Education } from "@/type";
import { Plus } from "lucide-react";

import React, { useState } from "react";
type Props = {
  formation: Education[];
  setFormation: (formation: Education[]) => void;
};
const FormationsForm: React.FC<Props> = ({ formation, setFormation }) => {
  const [newFormation, setNewFormation] = useState<Education>({
    degree: "",
    school: "",
    startDate: "",
    endDate: "",
    description: "",
  });
   const handleAddFormation = () => {
    setFormation([...formation, newFormation]);
    setNewFormation({
      degree: "",
      school: "",
      startDate: "",
      endDate: "",
      description: "",
    });
  };
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLAreaElement>,
    fied: keyof Education,
  ) => {
    setNewFormation({ ...newFormation, [fied]: e.target.value });
  };
  return (
    <div>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between">
          <input
            type="text"
            placeholder="Nom de la formation"
            value={newFormation.degree}
            onChange={(e) => handleChange(e, "degree")}
            className="input input-bordered w-full"
          />
          <input
            type="text"
            placeholder="Nom de l'établissement"
            value={newFormation.school}
            onChange={(e) => handleChange(e, "school")}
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
            value={newFormation.startDate}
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
            value={newFormation.endDate}
            onChange={(e) => handleChange(e, "endDate")}
            className="input input-bordered w-full ml-4"
          />
        </div>
        <textarea
          placeholder="Description"
          value={newFormation.description}
          onChange={(e) => handleChange(e, "description")}
          className="input input-bordered  w-full"
        ></textarea>
      </div>
      <button onClick={handleAddFormation} className="btn btn-primary mt-4">
        Ajouter
        <Plus className="m-4 " />
      </button>
    </div>
  );
};

export default FormationsForm;
