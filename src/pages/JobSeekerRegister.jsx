import React, { useEffect, useState } from "react";

import Education from "../components/Home/Education";
import Attachments from "../components/Home/Attachments";
import JobPreferences from "../components/Home/JobPreferences";
import PersonalInfo from "../components/Home/PersonalInfo";
import ReviewSubmit from "../components/Home/ReviewSubmit";
import Skills from "../components/Home/Skills";
import WorkExperience from "../components/Home/WorkExperience";

import jobSeekerMenu from "../constants/jobSeekerMenu";
import { AlertCircle } from "lucide-react";

/* ---------- simple icon: circle with step number ---------- */
const StepIcon = ({ index, active }) => (
  <div
    className={`flex items-center justify-center rounded-full w-8 h-8 text-sm font-medium ${
      active ? "bg-white text-teal-700" : "bg-transparent border border-white text-white/90"
    }`}
    aria-hidden
  >
    {index + 1}
  </div>
);


const initialForm = {
  first_name: "",
  middle_name: "",
  last_name: "",
  password: "",
  email: "",
  phone: "",
  alternate_phone: "",
  address: "",
  pincode: "",
  city: "",
  district: "",
  state: "",
  adhar_no: "",
  pancard_no: "",
  linkedInOrSocialMedia: "",
  highest_education: "",
  education: [
    // one empty entry to start (optional)
    {
      degree: "",
      major: "",
      university: "",
      graduation_year: ""
    }
  ],
  experience: "Fresher",
  work_experience: [
    {
      job_title: "",
      company: "",
      start_date: "",
      end_date: "",
      responsibilities: ""
    },
  ],

  skills_and_qualifications: [], // array of strings

  // job preferences: array of ObjectId strings
  job_preferences: [],

  // attachments: keep File objects for upload
  attachments: {
    resume: null,
    adhar_front: null,
    adhar_back: null,
    pancard_front: null,
    pancard_back: null,
  },

};
/* ---------- Sidebar component ---------- */
function Sidebar({ activeId, setActiveId, errors }) {
  return (
    <aside className="w-72  min-h-[calc(100vh-50px)]  overflow-y-auto p-6 bg-teal-700 text-white hidden md:block rounded-tr-2xl rounded-br-2xl">
      <div className="space-y-6">
        {jobSeekerMenu.map((item, idx) => {
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveId(item.id);
                // update hash for deep linking
                window.location.hash = `#${item.id}`;
              }}
              className={`w-full text-left flex items-center gap-4 py-2 px-1 rounded-md transition-all ${
                active ? "bg-white/10 ring-2 ring-white/20" : "hover:bg-white/5"
              }`}
              aria-current={active ? "step" : undefined}
            >
              <div className="flex flex-col items-center mr-2">
                <StepIcon index={idx} active={active} />
                {/* vertical line to next step */}
                {idx !== jobSeekerMenu.length - 1 && (
                  <div className="w-px h-8 bg-white/30 mt-1" aria-hidden></div>
                )}
              </div>

              <div className="flex-1">
                <div className={`font-semibold ${active ? "text-white" : "text-white/90"}`}>
                  {item.label}
                </div>
                {Object.keys(errors[item.id] || {}).length !== 0 && <AlertCircle className="text-red-500" />}
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}



/* ---------- Main content area ---------- */
function MainContent({ activeId, form, setForm, onPrev, onNext, validate, errors }) {
  let Component = null;
  switch (activeId) {
    case "personal":
      Component = PersonalInfo;
      break;
    case "education":
      Component = Education;
      break;
    case "work":
      Component = WorkExperience;
      break;
    case "skills":
      Component = Skills;
      break;
    case "preferences":
      Component = JobPreferences;
      break;
    case "attachments":
      Component = Attachments;
      break;
    case "review":
      Component = ReviewSubmit;
      break;
    default:
      Component = PersonalInfo;
  }

  return (
    <main className="flex-1">
      <div className="w-full min-h-[calc(100vh-50px)] flex bg-white rounded-lg shadow p-8">
        <Component form={form} setForm={setForm} onPrev={onPrev} onNext={onNext} validate={validate} errors={errors} />
      </div>
    </main>
  );
}

/* ---------- App (page) ---------- */
export default function JobSeekerRegister() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({
  personal: {},
  attachments: {},
});

  
  // default to hash or first jobSeekerMenu
  const defaultId = window.location.hash ? window.location.hash.replace("#", "") : jobSeekerMenu[0].id;
  const [activeId, setActiveId] = useState(
    jobSeekerMenu.some((m) => m.id === defaultId) ? defaultId : jobSeekerMenu[0].id
  );

  const onPrev = () => {
    const curr = jobSeekerMenu.find(item => item.id === activeId);
    const pre = jobSeekerMenu.find(item => item.number === curr.number - 1)
    setActiveId(pre.id)
  }

  const onNext = () => {
    const curr = jobSeekerMenu.find(item => item.id === activeId);
    const next = jobSeekerMenu.find(item => item.number === curr.number + 1)
    setActiveId(next.id)
  }
  const validate = () => {

  setErrors({})
    
  let hasError = false;

  if (form.first_name.trim() === "") {
    setErrors(prev => ({ ...prev, personal: { ...prev.personal, first_name: "First Name is required" } }));
    hasError = true;
  }
  if (form.email.trim() === "") {
    setErrors(prev => ({ ...prev, personal: { ...prev.personal, email: "Email is required" } }));
    hasError = true;
  }
  if (form.phone.trim() === "") {
    setErrors(prev => ({ ...prev, personal: { ...prev.personal, phone: "Phone is required" } }));
    hasError = true;
  }
  if (form.address.trim() === "") {
    setErrors(prev => ({ ...prev, personal: { ...prev.personal, address: "Address is required" } }));
    hasError = true;
  }
  if (!form.pincode) {
    setErrors(prev => ({ ...prev, personal: { ...prev.personal, pincode: "Pincode is required" } }));
    hasError = true;
  }
  if (form.city.trim() === "") {
    setErrors(prev => ({ ...prev, personal: { ...prev.personal, city: "City is required" } }));
    hasError = true;
  }
  if (form.district.trim() === "") {
    setErrors(prev => ({ ...prev, personal: { ...prev.personal, district: "District is required" } }));
    hasError = true;
  }
  if (form.state.trim() === "") {
    setErrors(prev => ({ ...prev, personal: { ...prev.personal, state: "State is required" } }));
    hasError = true;
  }
  if (!form.adhar_no) {
    setErrors(prev => ({ ...prev, personal: { ...prev.personal, adhar_no: "Adhar number is required" } }));
    hasError = true;
  }
  if (!form.attachments.resume) {
    setErrors(prev => ({ ...prev, attachments: { ...prev.attachments, resume: "Resume is required" } }));
    hasError = true;
  }
  if (!form.attachments.adhar_front) {
    setErrors(prev => ({ ...prev, attachments: { ...prev.attachments, adhar_front: "Adhar photo is required" } }));
    hasError = true;
  }
  if (!form.attachments.adhar_back) {
    setErrors(prev => ({ ...prev, attachments: { ...prev.attachments, adhar_back: "Adhar photo is required" } }));
    hasError = true;
  }
  
    console.log(errors)
  return !hasError; // true if form is valid, false if there are errors
};



  // react to browser back/forward (hashchange)
  useEffect(() => {
    const onHash = () => {
      const id = window.location.hash.replace("#", "");
      if (jobSeekerMenu.some((m) => m.id === id)) setActiveId(id);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <div className="min-h-[calc(100vh-50px)] bg-gray-100 flex">
      <Sidebar activeId={activeId} setActiveId={setActiveId} errors={errors} />
      <div className="flex-1">
        {/* small-screen header to pick step (visible on md:hidden) */}
        <div className="md:hidden p-4 bg-teal-700 text-white flex items-center justify-between">
          <div className="font-semibold">{jobSeekerMenu.find((m) => m.id === activeId)?.label}</div>
          <select
            value={activeId}
            onChange={(e) => {
              setActiveId(e.target.value);
              window.location.hash = `#${e.target.value}`;
            }}
            className="bg-white/20 text-white rounded px-2 py-1"
          >
            {jobSeekerMenu.map((m) => (
              <option className="text-black" key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <MainContent activeId={activeId} form={form} setForm={setForm} onPrev={onPrev} onNext={onNext} validate={validate}  errors={errors} />
      </div>
    </div>
  );
}
