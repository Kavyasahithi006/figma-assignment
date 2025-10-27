import { useState } from "react";

export default function TopWidget() {
  const [activeTab, setActiveTab] = useState("about");

  const tabs = [
    { id: "about", label: "About Me" },
    { id: "experiences", label: "Experiences" },
    { id: "recommended", label: "Recommended" },
  ];

  const content = {
    about: `Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.

    I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4-year-old twin daughters – Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM.`,
    experiences: `Over the years, I’ve worked with several amazing clients helping them transition to Salesforce. My expertise includes CRM integrations, automation workflows, and client onboarding.`,
    recommended: `“Dave is one of the most dedicated professionals I’ve worked with. His ability to handle multiple projects and deliver results on time is impressive.”`,
  };

  return (
    <div className="w-full max-w-xl bg-[#1E1E2E]/70 backdrop-blur-md rounded-2xl shadow-lg p-6 text-gray-200">
      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
              activeTab === tab.id
                ? "bg-[#2E2E48] text-white shadow-md"
                : "bg-transparent text-gray-400 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-[#2E2E48]/60 p-4 rounded-xl h-48 overflow-y-auto">
        <p className="text-sm leading-relaxed whitespace-pre-line">{content[activeTab]}</p>
      </div>
    </div>
  );
}
