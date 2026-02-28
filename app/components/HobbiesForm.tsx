
import { Hobby } from '@/type';
import { Plus } from 'lucide-react';
import React, { useState } from 'react'
type Props = {
  hobby: Hobby[];
  setHobby: (hobby: Hobby[]) => void;
};
const HobbiesForm:React.FC< Props > = ({  hobby, setHobby}) => {
  const handleAddCompetence=()=>{
     setHobby([...hobby, newHobby]);
    setNewHobby({
      name: "",
     
    });
  }
   const [newHobby, setNewHobby] = useState<Hobby>({
      name: "",
      
    });
  const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLAreaElement>,
      fied: keyof Hobby,
    ) => {
      setNewHobby({ ...newHobby, [fied]: e.target.value });
    };


  return (
    <div>
          <input
            type="text"
            placeholder="Nom du loisir"
            value={newHobby.name}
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

export default HobbiesForm