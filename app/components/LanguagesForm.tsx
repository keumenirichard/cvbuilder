import { Language } from "@/type";
import { Plus } from "lucide-react";
import React, { useState } from "react";
type Props = {
  language: Language[];
  setLanguage: (language: Language[]) => void;
};
const LanguagesForm: React.FC<Props> = ({ language, setLanguage }) => {

  const [newLanguage, setNewLanguage] = useState<Language>({
    language: "",
    proficiency:"",
  });
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLAreaElement>,
    fied: keyof Language,
  ) => {
    setNewLanguage({ ...newLanguage, [fied]: e.target.value });
  };

  const niveaux = ["Debutant", "Intermédiaire", "Avancé"];
  const handleAddLanguage = () => {
    setLanguage([...language, newLanguage]);
    setNewLanguage({
      language: "",
      proficiency:"",
      
    });
  };
  return (
    <div>
      <div className="flex flex-col space-y-4 w-full">
        <input
          type="text"
          placeholder="Nom de la langue"
          value={newLanguage.language}
          onChange={(e) => handleChange(e, "language")}
          className="input input-bordered w-full"
        />
        <select
          value={newLanguage.proficiency}
          onChange={(e) => handleChange(e, "proficiency")}
          className="select select-bordered w-full"
        >
            <option >Selectionne le niveau de maitrise</option>
          {niveaux.map((niveau) => (
            <option key={niveau} value={niveau}>
              {niveau}
            </option>
          ))}
        </select>
      </div>
       <button onClick={handleAddLanguage} className="btn btn-primary mt-4">
        Ajouter
        <Plus className="m-4 " />
      </button>
    </div>
  );
};

export default LanguagesForm;
