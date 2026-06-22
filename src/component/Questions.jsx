import React, { useState } from "react";

const Questions = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  const questionAns = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more on thousands of internet-connected devices.",
    },
    {
      question: "How much does Netflix cost?",
      answer:
        "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649/month.",
    },
    {
      question: "Where can I watch?",
      answer:
        "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com or on any internet-connected device that offers the Netflix app.",
    },
    {
      question: "How do I cancel?",
      answer:
        "Netflix is flexible. You can easily cancel your account online in two clicks. There are no cancellation fees.",
    },
    {
      question: "What can I watch on Netflix?",
      answer:
        "Netflix has an extensive library of feature films, documentaries, shows, anime, award-winning Netflix originals, and more.",
    },
    {
      question: "Is Netflix good for kids?",
      answer:
        "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films.",
    },
  ];

  return (
    <div className="py-10 px-4 sm:px-6 md:px-8 lg:px-12">
      <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-center mb-8">
        Frequently Asked Questions
      </h1>

      <div className="max-w-5xl mx-auto">
        {questionAns.map((item, index) => (
          <div key={index} className="mb-2">
            <div
              onClick={() => handleToggle(index)}
              className="cursor-pointer bg-gray-800 p-4 sm:p-5 flex items-center justify-between"
            >
              <h2 className="text-base sm:text-xl md:text-2xl font-medium pr-4">
                {item.question}
              </h2>
              <span className="text-2xl sm:text-4xl flex-shrink-0">
                {activeIndex === index ? "×" : "+"}
              </span>
            </div>

            <div
              className={`overflow-hidden bg-gray-700 transition-all duration-500 ${
                activeIndex === index ? "max-h-96 p-4 sm:p-5" : "max-h-0 px-4"
              }`}
            >
              <p className="text-sm sm:text-base md:text-lg text-gray-200">
                {item.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Questions;