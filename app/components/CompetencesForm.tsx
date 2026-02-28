import { Skill } from '@/type';
import { Plus } from 'lucide-react';
import React, { useState } from 'react'
type Props = {
  competence: Skill[];
  setCompetence: (competence: Skill[]) => void;
};
const CompetencesForm:React.FC< Props > = ({  competence, setCompetence}) => {
  const handleAddCompetence=()=>{
     setCompetence([...competence, newCompetence]);
    setNewCompetence({
      name: "",
     
    });
  }
   const [newCompetence, setNewCompetence] = useState<Skill>({
      name: "",
      
    });
  const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLAreaElement>,
      fied: keyof Skill,
    ) => {
      setNewCompetence({ ...newCompetence, [fied]: e.target.value });
    };
  return (
    <div>
         <input
            type="text"
            placeholder="Nom de la compétence"
            value={newCompetence.name}
            onChange={(e) => handleChange(e, "name")}
            className="input input-bordered w-full"
          />
           <button onClick={handleAddCompetence} className="btn btn-primary mt-4">
        Ajouter
        <Plus className="m-4 " />
      </button>
    </div>
  )
}

export default CompetencesForm