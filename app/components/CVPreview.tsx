import { Education, Experience, Hobby, Language, PersonalDetails, Skill } from "@/type";
import { ArrowBigRight, BriefcaseBusiness, GraduationCap, Mail, MapPinCheckInside, MoonStarIcon, Phone, Star, StarIcon, StarOff, Stars } from "lucide-react";
import Image from "next/image";
import React from "react";
type Props = {
  personalDetails: PersonalDetails;
  file: File | null;
  theme:string;
  experiences: Experience [];
  formations: Education [];
  competences: Skill[];
  languages:Language[];
  hobbies:Hobby[];
  download?:boolean;
  ref?:any;
};
const CVPreview: React.FC<Props> = ({ personalDetails, file,theme, experiences, formations, competences, languages, hobbies, download, ref}) => {
  function formatDate(dateString: string):string{
    const date=new Date(dateString)
    const options: Intl.DateTimeFormatOptions = {day: '2-digit', month:'short', year:'numeric'};
    return date.toLocaleDateString('fr-FR', options);
  }
  function etoile(prof:string){
    if(prof=="Debutant"){
      return (<div ><StarIcon className="w-4 text-primary"/></div>)
    }else if(prof=="Intermédiaire"){
       return (<div className="flex"><StarIcon className="w-4 text-primary"/><StarIcon className="w-4 text-primary"/></div>)
    }else{
      return (<div className="flex"><StarIcon className="w-4 text-primary"/><StarIcon className="w-4 text-primary"/><StarIcon className="w-4 text-primary"/></div>)
    }
  }
  return (
    <div ref={ref} className={`flex p-16 w-[950px] h-[1200px] shadow-lg ${download?'mb-10':''}`} data-theme={theme}>
      <div className="flex flex-col w-1/3">
        <div className="h-80 rounded-full overflow-hidden border-8 border-primary">
          {file && (
            <Image
              src={URL.createObjectURL(file)}
              width={300}
              height={300}
              alt="sorry"
              className="w-full h-full rounded-lg object-cover"
              onLoadingComplete={() => {
                if (typeof file !== "string") {
                  URL.revokeObjectURL(URL.createObjectURL(file));
                }
              }}
            />
          )}
        </div>
        <div className="mt-4 flex-col w-full">
          <div>
            <h1 className="uppercase font-bold my-2">CONTACT</h1>
            <ul className="space-y-2">
              <li className="flex">
                <div className="break-all text-sm relative">
                  <div className="ml-8">{personalDetails.phone}</div>
                  {personalDetails.phone && (
                    <div className="absolute left-0 top-0">
                      <Phone className="w-5 text-primary" />
                    </div>
                  )}
                </div>
              </li>
              <li className="flex">
                <div className="break-all text-sm relative">
                  <div className="ml-8">{personalDetails.email}</div>
                  {personalDetails.email && (
                    <div className="absolute left-0 top-0">
                      <Mail className="w-5 text-primary" />
                    </div>
                  )}
                </div>
              </li>

              <li className="flex">
                <div className="break-all text-sm relative">
                  <div className="ml-8">{personalDetails.adress}</div>
                  {personalDetails.adress && (
                    <div className="absolute left-0 top-0">
                      <MapPinCheckInside className="w-5 text-primary" />
                    </div>
                  )}
                </div>
              </li>
            </ul>
          </div>
          <div className="mt-6">
            <h1 className="uppercase font-bold my-2">
              COMPETENCES
            </h1>
            <ul className="space-x-2 flex flex-wrap">
              {competences.map((skill, index)=>(
                <li key={index}>
                    <span className="badge badge-primary">{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
           <div className="mt-6">
            <h1 className="uppercase font-bold my-2">
              LANGUES
            </h1>
            <ul className="space-y-4 flex flex-col ml-2">
              {languages.map((lang, index)=>(
                <li key={index}>
                    <div className="flex flex-col">
                    <span>{lang.language}</span>
                    <span>{
                       etoile(lang.proficiency)
                      }</span>
                    </div>
                </li>
              ))}
            </ul>
          </div>
           <div className="mt-6">
            <h1 className="uppercase font-bold my-2">
              LOISIRS
            </h1>
            <ul className="space-x-2 flex flex-col">
              {hobbies.map((hobbi, index)=>(
                <li key={index} className="flex space-x-1">
                   <ArrowBigRight className="text-primary"/>
                    <span className="font-semibold">{hobbi.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="w-2/3 ml-8">
        <div className="w-full flex flex-col space-y-4">
            <h1 className="uppercase text-xl">{personalDetails.fullName}</h1>
            <h2 className="uppercase text-5xl font-bold text-primary">{personalDetails.postSeeking}</h2>
            <p className="break-all w-full text-sm">{personalDetails.description}</p>
        </div>
        <section className="w-full h-fit p-5">
          <div>
            <h1  className="uppercase font-bold my-2">
              Experiences
            </h1>
            <ul className="steps steps-vertical space-y-3">
               { experiences.map((exp, index)=>(
                  <li key={index} className="step step-primary">
                     <div className="text-left">
                       <h2 className="flex text-md uppercase font-bold">
                         <BriefcaseBusiness className="w-5"/>
                         <span className="ml-2">
                          {exp.jobTitle}
                         </span>
                       </h2>
                       <div className="text-sm my-2 ">
                        <span className="badge badge-primary">
                          {exp.companyName}
                        </span>
                        <span className="italic ml-2">
                         Du {formatDate(exp.startDate)} au {formatDate(exp.endDate)}
                        </span>
                       </div>
                       <p className="text-sm">{exp.description}</p>
                     </div>
                  </li>
                ))
               }
            </ul>
          </div>
          
        </section>
        <section className="w-full h-fit p-5">
          <div>
            <h1 className="uppercase font-bold my-2">
              Formations
            </h1>
            <ul className="steps steps-vertical space-y-3">
               {formations.map((form, index)=>(
                  <li key={index} className="step step-secondary">
                     <div className="text-left">
                       <h2 className="flex text-md uppercase font-bold">
                         <GraduationCap className="w-5"/>
                         <span className="ml-2">
                          {form.degree}
                         </span>
                       </h2>
                       <div className="text-sm my-2 ">
                        <span className="badge badge-secondary">
                          {form.school}
                        </span>
                        <span className="italic ml-2">
                         Du {formatDate(form.startDate)} au {formatDate(form.endDate)}
                        </span>
                       </div>
                       <p className="text-sm">{form.description}</p>
                     </div>
                  </li>
                ))
               }
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CVPreview;
