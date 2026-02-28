import { Education, Experience, Hobby, Language, PersonalDetails, Skill } from "./type";

export const personalDetailsPreset:PersonalDetails={
    fullName:'John Doe',
    email:'johndoe@example.com',
    phone:'+123456789',
    adress:'123, Avenue Example, Paris, France',
    photoUrl:'',
    postSeeking:'Chargé de Communication',
    description:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo at accusamus quasi veritatis totam a nostrum hic, amet error ad aliquam eos consectetur, blanditiis deserunt dicta quidem! Cupiditate, nisi nemo.Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo at accusamus quasi veritatis totam a nostrum hic, amet error ad aliquam eos consectetur, blanditiis deserunt dicta quidem! Cupiditate, nisi nemo.Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo at accusamus quasi veritatis totam a nostrum hic, amet error ad aliquam eos consectetur, blanditiis deserunt dicta quidem! Cupiditate, nisi nemo.'

};

export const experiencesPreset: Experience[]=[
    {
        id:'uuid-1',
        jobTitle:'Developpeur Web',
        companyName:'Tech Solutions',
        startDate:'2022-01-01',
        endDate:'2023-01-01',
        description:'Développement d\'applications web en utilisant REACT et NODEJS'

    },
     {
        id:'uuid-2',
        jobTitle:'Developpeur Mobile',
        companyName:'Sanchez Sarl',
        startDate:'2022-01-01',
        endDate:'2023-01-01',
        description:'Développement d\'applications Mobile'

    }
];

export const educationsPreset:Education[]=[
    {
        id:'uuid-3',
        degree:'Master en Informatique',
        school:'Université de Paris',
        startDate:'2022-01-01',
        endDate:'2023-01-01',
        description:'Spécialisation en developpement web et bases de données'

    }
];

export const skillsPreset: Skill[]=[
    {id:'uuid-4', name:'React.js'},
    {id:'uuid-5', name:'Node.js'}
];

export const languagePreset:Language[]=[
    {id:'uuid-6', language:'Anglais', proficiency:'Avancé'},
     {id:'uuid-7', language:'Français', proficiency:'Débutant'}
];

export const hobbiesPreset:Hobby[]=[
    {id:'uuid-8', name:'Voyager'},
     {id:'uuid-9', name:'Lire les livres'}
];