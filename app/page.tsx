"use client";
import { Eye, RotateCw, Save } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  PersonalDetails,
  Experience,
  Education,
  Skill,
  Language,
  Hobby,
} from "@/type";
import {
  educationsPreset,
  experiencesPreset,
  hobbiesPreset,
  languagePreset,
  personalDetailsPreset,
  skillsPreset,
} from "@/presets";
import PersonalDetailsForm from "./components/PersonalDetailsForm";

import ExperiencesForm from "./components/ExperiencesForm";
import FormationsForm from "./components/FormationsForm";
import CompetencesForm from "./components/CompetencesForm";
import LanguagesForm from "./components/LanguagesForm";
import HobbiesForm from "./components/HobbiesForm";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import confetti from "canvas-confetti";
import CVPreview from "./components/CVPreview";

export default function Home() {
  const [personalDetails, setPersonalDetails] = useState<PersonalDetails>(
    personalDetailsPreset,
  );
  const handleResetPersonalsDetails = () => {
    setPersonalDetails({
      fullName: "",
      email: "",
      phone: "",
      adress: "",
      photoUrl: "",
      postSeeking: "",
      description: "",
    });
  };

  const handleResetExperiences = () => {
    setExperience([]);
  };
  const handleResetHobbies = () => {
    setHobby([]);
  };
  const handleResetLanguages = () => {
    setLanguage([]);
  };
  const handleResetFormations = () => {
    setFormation([]);
  };
  const handleResetCompetences = () => {
    setCompetence([]);
  };
  const [file, setFile] = useState<File | null>(null);
  const [theme, setTheme] = useState<string>("cupcake");
  const [zoom, setZoom] = useState<number>(163);
  const [experiences, setExperience] =
    useState<Experience[]>(experiencesPreset);
  const [formations, setFormation] = useState<Education[]>(educationsPreset);
  const [competences, setCompetence] = useState<Skill[]>(skillsPreset);
  const [languages, setLanguage] = useState<Language[]>(languagePreset);
  const [hobbies, setHobby] = useState<Hobby[]>(hobbiesPreset);
  const themes = [
    "light",
    "dark",
    "cupcake",
    "bumbledee",
    "emerald",
    "corporate",
    "synthwave",
    "retro",
    "cyberpunk",
    "valentine",
    "halloween",
    "garden",
    "forest",
    "aqua",
    "lofi",
    "pastel",
    "fantasy",
    "wireframe",
    "black",
    "luxury",
    "dracula",
    "cmyk",
    "autumn",
    "business",
    "acid",
    "lemonade",
    "night",
    "coffee",
    "winter",
    "dim",
    "nord",
    "sunset",
  ];

  // useEffect(() => {
  //   const defaultImageUrl = "profile.jpg";
  //   fetch(defaultImageUrl)
  //     .then((res) => res.blob())
  //     .then((blob) => {
  //       const defaultFile = new File([blob], "profile.jpg", {
  //         type: blob.type,
  //       });

  //       setFile(defaultFile);
  //     });
  // });

  const cvPreviewRef = useRef(null);

  const handleDownloadPdf = async () => {
    const element = cvPreviewRef.current;
    if (element) {
      try {
        const canvas = await html2canvas(element, {
          scale: 3,
          useCORS: true,
        });
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "mm",
          format: "A4",
        });
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, 211, 298);
        pdf.save("cv.pdf");

        const modal = document.getElementById(
          "my_modal_3",
        ) as HTMLDialogElement;
        if (modal) {
          modal.close();
        }
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          zIndex: 9999,
        });
      } catch (error) {
        console.error("Erreur lors de la génération du PDF :", error);
      }
    }
  };
  return (
    <div>
      <div className="hidden lg:block">
        <section className="flex items-center h-screen">
          <div className="w-1/3 h-full p-10 bg-base-200 scrollable no-scrollbar">
            <div className="mb-4 flex justify-between items-center">
              <h1 className="text-2xl font-bold italic">
                CV <span className="text-primary">Builder</span>
              </h1>
              <button
                className="btn btn-primary"
                onClick={() =>
                  (
                    document.getElementById("my_modal_3") as HTMLDialogElement
                  ).showModal()
                }
              >
                Prévisualiser <Eye className="w-4" />
              </button>
            </div>
            <div className="flex flex-col gap-6 rounded-lg">
              <div className="flex justify-between items-center">
                <h1 className="badge badge-primary badge-outline">
                  Qui etes vous ?{" "}
                </h1>
                <button
                  onClick={handleResetPersonalsDetails}
                  className="btn btn-primary btn-small"
                >
                  <RotateCw className="w-4" />
                </button>
              </div>
              <PersonalDetailsForm
                personalDetails={personalDetails}
                setPersonalDetails={setPersonalDetails}
                setFile={setFile}
              />
              <div className="flex justify-between items-center">
                <h1 className="badge badge-primary badge-outline">
                  Expériences{" "}
                </h1>
                <button
                  onClick={handleResetExperiences}
                  className="btn btn-primary btn-small"
                >
                  <RotateCw className="w-4" />
                </button>
              </div>
              <ExperiencesForm
                experience={experiences}
                setExperience={setExperience}
              />
              <div className="flex justify-between items-center">
                <h1 className="badge badge-primary badge-outline">
                  Expériences{" "}
                </h1>
                <button
                  onClick={handleResetFormations}
                  className="btn btn-primary btn-small"
                >
                  <RotateCw className="w-4" />
                </button>
              </div>
              <FormationsForm
                formation={formations}
                setFormation={setFormation}
              />
              <div className="flex justify-between items-center">
                <h1 className="badge badge-primary badge-outline">
                  Compétences{" "}
                </h1>
                <button
                  onClick={handleResetCompetences}
                  className="btn btn-primary btn-small"
                >
                  <RotateCw className="w-4" />
                </button>
              </div>
              <CompetencesForm
                competence={competences}
                setCompetence={setCompetence}
              />
              <div className="flex justify-between items-center">
                <h1 className="badge badge-primary badge-outline">Langues </h1>
                <button
                  onClick={handleResetLanguages}
                  className="btn btn-primary btn-small"
                >
                  <RotateCw className="w-4" />
                </button>
              </div>
              <LanguagesForm language={languages} setLanguage={setLanguage} />
              <div className="flex justify-between items-center">
                <h1 className="badge badge-primary badge-outline">Loisirs </h1>
                <button
                  onClick={handleResetHobbies}
                  className="btn btn-primary btn-small"
                >
                  <RotateCw className="w-4" />
                </button>
              </div>
              <HobbiesForm hobby={hobbies} setHobby={setHobby} />
            </div>
          </div>

          <div className="w-2/3 h-full   bg-cover bg-[no-rapeat] bg-center scrollable-preview relative">
            <div className="flex items center justify-center fixed z-[9999] top-5 right-5">
              <input
                type="range"
                min={50}
                max={200}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="range range-xs range-primary"
              />
              <p className="text-sm ml-4 font-bold text-primary">{zoom}%</p>
            </div>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="select select-bordered fixed z-[9999] selet-sm top-12 right-5"
            >
              {themes.map((themeName) => (
                <option key={themeName} value={themeName}>
                  {themeName}
                </option>
              ))}
            </select>
            <div
              className="flex justify-center items-center"
              style={{ transform: ` scale(${zoom / 200})` }}
            >
              <CVPreview
                personalDetails={personalDetails}
                file={file}
                theme={theme}
                experiences={experiences}
                formations={formations}
                competences={competences}
                languages={languages}
                hobbies={hobbies}
                
              />
            </div>
          </div>
        </section>
        <dialog id="my_modal_3" className="modal w-full">
          <div className="modal-box w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <form method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                X
              </button>
            </form>
            <div className="mt-5">
              <div className="flex justify-end mb-5">
                <button onClick={handleDownloadPdf} className="btn btn-primary">
                  Télécharger
                  <Save className="w-4" />
                </button>
              </div>
            </div>
            <div className="w-full max-x-full overflow-auto">
              <div className="w-full max-w-full flex justify-center items-center ">
                <CVPreview
                  personalDetails={personalDetails}
                  file={file}
                  theme={theme}
                  experiences={experiences}
                  formations={formations}
                  competences={competences}
                  languages={languages}
                  hobbies={hobbies}
                  download={true}
                  ref={cvPreviewRef}
                />
              </div>
            </div>
          </div>
        </dialog>
      </div>
      <div className="lg:hidden">
        <div className="hero bg-base-200 min-h-screen">
          <div className="hero-content text-center">
            <div className="max-w-md">
              <h1 className="text-3xl font-bold">
                Désolé, le CV BUILDER est uniquement accessible sur ordinateur.
              </h1>
              <Image
                src="/sorry.gif"
                width={500}
                height={500}
                alt="sorry"
                className="mx-auto my-6"
              />
              <p className="py-6">
                Pour créer et personnaliser votre CV, veuillez utiliser un
                ordinateur. Nous vous remercions pour votre compréhension.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
