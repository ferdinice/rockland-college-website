import React, { useState } from "react";
import { Book, Cpu, Palette, Calculator } from "lucide-react";

const Programs = () => {
  const [activeTab, setActiveTab] = useState("science");

  const programs = {
    science: {
      title: "Science Program",
      description: "Hands-on learning with advanced laboratories",
      icon: <Book className="h-8 w-8" />,
      features: [
        "Physics Lab",
        "Chemistry Lab",
        "Biology Research",
        "Environmental Science",
      ],
      color: "bg-blue-500",
    },
    technology: {
      title: "Technology Program",
      description: "Coding, robotics, and AI development",
      icon: <Cpu className="h-8 w-8" />,
      features: [
        "Coding Workshops",
        "Robotics Club",
        "AI Projects",
        "3D Printing",
      ],
      color: "bg-purple-500",
    },
    arts: {
      title: "Arts Program",
      description: "Creative expression through arts",
      icon: <Palette className="h-8 w-8" />,
      features: ["Visual Arts", "Music", "Drama", "Digital Arts"],
      color: "bg-red-500",
    },
    mathematics: {
      title: "Mathematics Program",
      description: "Advanced mathematical concepts",
      icon: <Calculator className="h-8 w-8" />,
      features: [
        "Advanced Calculus",
        "Statistics",
        "Math Olympiad",
        "Applied Math",
      ],
      color: "bg-green-500",
    },
  };

  const tabs = Object.keys(programs);

  return (
    <section id="programs" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Academic Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Diverse programs designed to match every student's passion
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-medium ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {programs[tab].title}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-4 mb-6">
            <div
              className={`p-3 rounded-lg text-white ${programs[activeTab].color}`}
            >
              {programs[activeTab].icon}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">
                {programs[activeTab].title}
              </h3>
              <p className="text-gray-600">{programs[activeTab].description}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                Program Features
              </h4>
              <ul className="space-y-3">
                {programs[activeTab].features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700">
                Learn More
              </button>
            </div>

            {/* <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                Program Highlights
              </h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Duration</span>
                  <span className="font-semibold">4 Years</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Grade Levels</span>
                  <span className="font-semibold">9-12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Certification</span>
                  <span className="font-semibold">
                    Internationally Recognized
                  </span>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
