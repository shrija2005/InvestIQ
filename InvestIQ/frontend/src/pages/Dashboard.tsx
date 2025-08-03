import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import axios from "axios"
import { API_URL } from "../utils/api"
import { BookOpen, Award, TrendingUp } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import LoadingSpinner from "../components/ui/LoadingSpinner"

interface Course {
  _id: string
  title: string
  image: string
  slug: string
  level: string
  topic: string
  thumbnail?: string
}

interface Progress {
  courseProgressPercentage: number
  completedLectures: number
  allLectures: number
}

export default function Dashboard() {
  const [courses, setCourses] = useState<Course[]>([])
  const [myCourses, setMyCourses] = useState<Course[]>([])
  const [progress, setProgress] = useState<Record<string, Progress>>({})
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [coursesRes, myCoursesRes] = await Promise.all([
          axios.get(`${API_URL}/course/all`),
          axios.get(`${API_URL}/mycourse`),
        ])
        setCourses(coursesRes.data.courses)
        setMyCourses(myCoursesRes.data.courses)

        const progressData: Record<string, Progress> = {}
        for (const course of myCoursesRes.data.courses) {
          try {
            const progressRes = await axios.get(`${API_URL}/user/progress?course=${course._id}`)
            progressData[course._id] = progressRes.data
          } catch (error) {
            console.error(`Failed to fetch progress for course ${course._id}`, error)
          }
        }

        setProgress(progressData)
      } catch (error) {
        console.error("Failed to fetch dashboard data", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return <LoadingSpinner />
  }

  const server = API_URL

  return (
    <div
      className="min-h-screen relative overflow-hidden px-6 py-12 space-y-8"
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

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Welcome */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow p-6 text-white">
          <h1 className="text-2xl font-bold mb-2">{`Welcome back, ${user?.name}!`}</h1>
          <div className="flex items-center space-x-4">
            <span className="bg-indigo-700 bg-opacity-60 px-3 py-1 rounded-full text-indigo-200 text-sm font-medium">{user?.level}</span>
            <span className="text-indigo-300 text-sm">XP: {user?.xp}</span>
          </div>
          <div className="mt-4">
            <div className="w-full bg-indigo-900 bg-opacity-30 rounded-full h-2 overflow-hidden">
              <div
                className="bg-indigo-500 h-2 rounded-full transition-all"
                style={{ width: `${Math.min(100, (user?.xp || 0) % 100)}%` }}
              />
            </div>
            <div className="mt-1 text-xs text-indigo-400 text-right">
              {100 - ((user?.xp || 0) % 100)} XP until next level
            </div>
          </div>
        </div>

        {/* My Courses */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-white">My Courses</h2>
            <Link to="/lessons" className="text-indigo-400 text-sm hover:underline">
              View all
            </Link>
          </div>

          {myCourses.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow p-6 text-center text-white">
              <h3 className="text-lg font-medium mb-2">No courses yet</h3>
              <p className="mb-4 text-indigo-300">Enroll in a course to start your financial education journey</p>
              <Link
                to="/lessons"
                className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {myCourses.map((course) => (
                <Link
                  key={course._id}
                  to={`/lesson/${course._id}`}
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow hover:shadow-lg transition overflow-hidden text-white"
                >
                  <div className="h-40 bg-indigo-900 bg-opacity-20 relative rounded-t-xl overflow-hidden">
                    <img
                      src={course.image?.includes("res.cloudinary.com") ? course.image : `${server}/${course.image}`}
                      alt={course.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/300x200?text=Course+Image'
                      }}
                    />
                    <span className="absolute top-2 right-2 bg-indigo-700 bg-opacity-70 px-2 py-1 rounded text-xs font-medium text-indigo-200">
                      {course.level}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium mb-1">{course.title}</h3>
                    <p className="text-sm text-indigo-300 mb-2">{course.topic}</p>

                    {progress[course._id] && (
                      <div>
                        <div className="flex justify-between text-xs mb-1 text-indigo-400">
                          <span>Progress</span>
                          <span>{Math.round(progress[course._id].courseProgressPercentage)}%</span>
                        </div>
                        <div className="w-full bg-indigo-900 bg-opacity-30 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-indigo-500 h-2 rounded-full transition-all"
                            style={{ width: `${progress[course._id].courseProgressPercentage}%` }}
                          />
                        </div>
                        <div className="mt-1 text-xs text-indigo-300">
                          {progress[course._id].completedLectures} of {progress[course._id].allLectures} lectures
                          completed
                        </div>
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Recommended */}
        {myCourses.length > 0 && courses.length > myCourses.length && (
          <div>
            <h2 className="text-xl font-bold mb-4 text-white">Recommended Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {courses
                .filter((course) => !myCourses.some((myCourse) => myCourse._id === course._id))
                .slice(0, 3)
                .map((course) => (
                  <Link
                    key={course._id}
                    to={`/lesson/${course._id}`}
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow hover:shadow-lg transition overflow-hidden text-white"
                  >
                    <div className="h-40 bg-indigo-900 bg-opacity-20 relative rounded-t-xl overflow-hidden">
                      <img
                        src={course.image?.includes("res.cloudinary.com") ? course.image : `${server}/${course.image}`}
                        alt={course.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = 'https://via.placeholder.com/300x200?text=Course+Image'
                        }}
                      />
                      <span className="absolute top-2 right-2 bg-indigo-700 bg-opacity-70 px-2 py-1 rounded text-xs font-medium text-indigo-200">
                        {course.level}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium mb-1">{course.title}</h3>
                      <p className="text-sm text-indigo-300">{course.topic}</p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <StatCard icon={<BookOpen className="h-5 w-5 text-indigo-400" />} label="Courses Enrolled" value={myCourses.length} />
          <StatCard icon={<Award className="h-5 w-5 text-indigo-400" />} label="Current Level" value={user?.level} />
          <StatCard icon={<TrendingUp className="h-5 w-5 text-indigo-400" />} label="Total XP" value={user?.xp} />
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value?: any }) {
  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow p-4 flex items-center space-x-3 text-white">
      <div className="w-10 h-10 bg-indigo-700 bg-opacity-60 rounded-full flex items-center justify-center">{icon}</div>
      <div>
        <p className="text-sm text-indigo-300">{label}</p>
        <p className="text-xl font-bold">{value ?? "-"}</p>
      </div>
    </div>
  )
}
