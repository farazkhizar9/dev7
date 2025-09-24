import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between border p-6 rounded-lg shadow">
      {/* Text Left */}
      <div className="md:w-1/2">
        <h1 className="text-3xl font-bold mb-4">Classic Wooden Bed</h1>
        <p>
          A strong and stylish wooden bed for a cozy and elegant bedroom look.
        </p>
        <p className="text-purple-600 font-bold mt-3 text-xl">$400</p>
      </div>

      {/* Image Right */}
      <div className="md:w-1/2 flex justify-center mt-6 md:mt-0">
        <Image
          src="/bbbb.jpeg"   // public folder
          alt="Classic Wooden Bed"
          width={400}
          height={300}
          className="rounded-lg shadow"
        />
      </div>
    </div>
  );
};

export default Home;
