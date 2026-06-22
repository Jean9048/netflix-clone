import React from "react";
import { LuMonitorPlay } from "react-icons/lu";
import { FaCloudDownloadAlt } from "react-icons/fa";
import { RiStarSmileLine } from "react-icons/ri";
import { LuSmile } from "react-icons/lu";

const Reasons = () => {
  const reasons = [
    {
      title: "Enjoy on your TV",
      detail: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      icon: <LuMonitorPlay />,
    },
    {
      title: "Download your series to watch offline",
      detail: "Save your favourites easily and always have something to watch.",
      icon: <FaCloudDownloadAlt />,
    },
    {
      title: "Watch anywhere",
      detail: "Stream unlimited movies and TV shows on your phone, tablet, laptop and TV.",
      icon: <RiStarSmileLine />,
    },
    {
      title: "Create profiles for children",
      detail: "Send children on adventures with their favourite characters in a space made just for them.",
      icon: <LuSmile />,
    },
  ];

  return (
    <div className="mt-10 px-4 sm:px-6 md:px-8 lg:px-12">
      <h2 className="font-bold text-2xl md:text-3xl mb-6">
        More reasons to join
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {reasons.map((reason, index) => (
          <div
            key={index}
            className="rounded-2xl min-h-[240px] sm:min-h-[280px] p-6 bg-gradient-to-b from-blue-950 to-gray-900 relative"
          >
            <h3 className="font-bold text-lg sm:text-xl md:text-2xl">
              {reason.title}
            </h3>
            <p className="py-4 text-gray-400 text-sm md:text-base">
              {reason.detail}
            </p>
            <div className="text-5xl md:text-6xl absolute bottom-5 right-5 opacity-60">
              {reason.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reasons;