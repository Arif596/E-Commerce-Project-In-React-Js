import { Clock, Lock, RotateCcw, Truck } from "lucide-react";
import React from "react";

function Features() {
  const features = [
    { icon: Truck, text: "Free Shipping", subtext: "On Orders over $100" },
    { icon: Lock, text: "Secure Payment", subtext: "100% protected payments" },
    { icon: RotateCcw, text: "Easy Returns", subtext: "30-day return policy" },
    {
      icon: Clock,
      text: "24/7 supports",
      subtext: "Dedicated Customer service",
    },
  ];
  return (
    <div className="bg-gray-100 py-5 px-4 md:px-6 lg:px-8 sm:flex-row">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {features.map((item, index) => {
            return (
              <div
                key={index}
                className="flex items-center justify-center text-center sm:text-left"
              >
                <item.icon
                  className="flex-shrink-0 h-10 w-10 text-gray-600"
                  aria-hidden="true"
                />
                <div className="ml-4">
                  <p className="text-base font-medium text-gray-900">
                    {item.text}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">{item.subtext}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Features;
