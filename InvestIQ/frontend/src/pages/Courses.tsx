import React, { useState } from "react";
import { CourseData } from "../context/CourseContext";
import CourseCard from "../components/common/Card";
import { Search } from "lucide-react";

interface Course {
  _id: string;
  image: string;
  title: string;
  createdBy: string;
  duration: number;
  description: string;
}

const Courses: React.FC = () => {
  const { courses, loading, error } = CourseData();
  const [searchTerm, setSearchTerm] = useState("");

  // Filtered courses based on searchTerm
  const filteredCourses = courses?.filter((course: Course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="min-h-screen relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: "url('/background-image.jpg')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-[#0f0c29]/90 to-black/90 z-0"></div>

      {/* Glow Effects */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-purple-500/30 rounded-full blur-[200px] z-0" />
      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-indigo-500/30 rounded-full blur-[200px] z-0" />

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 z-10 text-white">
        {/* Search Bar - Top Right */}
        <div className="w-full pb-4 flex justify-end items-start">
          <div className="w-full sm:w-auto flex justify-end items-center gap-2 px-4 py-2 border border-indigo-300 rounded-md shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 bg-indigo-900/30">
            <Search className="text-indigo-300" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-72 border-none bg-transparent placeholder-indigo-300 text-white focus:outline-none"
            />
          </div>
        </div>

        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold sm:text-5xl sm:tracking-tight lg:text-6xl">
            Unlock Your <span className="text-indigo-400">Potential</span>
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-xl text-indigo-300">
            Master new skills with our immersive learning experiences
          </p>
          <div className="mt-8 max-w-2xl mx-auto bg-indigo-900/30 rounded-lg p-4 border border-indigo-700">
            <p className="text-indigo-200 font-medium italic">
              "The beautiful thing about learning is that no one can take it away from you."
              <span className="block text-sm text-indigo-400 mt-1">— B.B. King</span>
            </p>
          </div>
        </div>

        {/* Courses Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-400"></div>
          </div>
        ) : error ? (
          <div className="bg-red-700/20 border-l-4 border-red-500 p-4 rounded-lg mb-8 text-red-200">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-red-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm">Error loading courses: {error.message}</p>
              </div>
            </div>
          </div>
        ) : filteredCourses && filteredCourses.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredCourses.map((course: Course) => (
                <CourseCard
                  key={course._id}
                  course={course}
                  className="transform hover:-translate-y-2 transition-transform duration-300"
                />
              ))}
            </div>
            <div className="mt-12 text-center text-indigo-200">
              <h3 className="text-2xl font-bold mb-3">
                Ready to begin your learning journey?
              </h3>
              <p className="text-lg max-w-3xl mx-auto">
                Each course is designed to take you from beginner to confident
                practitioner. Start with any course that sparks your curiosity!
              </p>
            </div>
          </>
        ) : (
          <div className="text-center py-16 bg-indigo-900/30 rounded-xl shadow-sm border border-indigo-700">
            <svg
              className="mx-auto h-12 w-12 text-indigo-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            <h3 className="mt-4 text-xl font-semibold text-indigo-300">
              No courses match your search
            </h3>
            <p className="mt-2 text-indigo-400">
              Try a different keyword to find what you're looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
