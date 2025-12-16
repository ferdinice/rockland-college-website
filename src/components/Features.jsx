import React from "react";
import { GraduationCap, Globe, Cpu, Heart } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <GraduationCap className="h-8 w-8" />,
      title: "Expert Faculty",
      description: "Learn from experienced educators and industry experts",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Global Curriculum",
      description: "Internationally recognized programs and certifications",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: <Cpu className="h-8 w-8" />,
      title: "Tech Integration",
      description: "Smart classrooms with cutting-edge technology",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Holistic Development",
      description: "Focus on academic and personal growth",
      color: "bg-red-100 text-red-600",
    },
  ];

  return (
    <section id="about" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Our School
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide a nurturing environment that fosters academic excellence
            and personal growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md">
              <div
                className={`inline-flex p-3 rounded-lg ${feature.color} mb-4`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
