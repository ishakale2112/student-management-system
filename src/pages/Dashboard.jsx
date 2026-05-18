import { motion } from 'framer-motion';
import { Users, BookOpen, TrendingUp, Activity, BarChart3, PieChart, LineChart } from 'lucide-react';
import { getStudents, coursesData } from '../data/students';

const Dashboard = () => {
  const studentsData = getStudents();
  const totalStudents = studentsData.length;
  const activeStudents = studentsData.filter(s => s.status === 'Active').length;
  const totalCourses = coursesData.length;
  const growthRate = 12.5;

  const stats = [
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Total Students',
      value: totalStudents,
      change: '+8.2%',
      changeType: 'positive',
      color: 'from-primary-400 to-primary-600',
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Total Courses',
      value: totalCourses,
      change: '+2',
      changeType: 'positive',
      color: 'from-primary-500 to-primary-700',
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: 'Active Students',
      value: activeStudents,
      change: '+5.1%',
      changeType: 'positive',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Growth Rate',
      value: `${growthRate}%`,
      change: '+2.3%',
      changeType: 'positive',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12,
      },
    },
  };

  // Chart placeholder component
  const ChartPlaceholder = ({ title, icon: Icon, type }) => (
    <motion.div
      variants={itemVariants}
      whileHover={{ scale: 1.02 }}
      className="glass-card p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <div className="p-2 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg">
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl">
        <div className="text-center">
          <Icon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500 text-sm">
            {type} Chart Placeholder
          </p>
          <p className="text-gray-400 text-xs mt-1">
            Connect to charting library
          </p>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900">
            Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Overview of your student management system
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card p-6 relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-10 rounded-full -translate-y-1/2 translate-x-1/2`} />
              <div className="relative">
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                  <div className="text-white">{stat.icon}</div>
                </div>
                <h3 className="text-gray-600 text-sm font-medium mb-1">
                  {stat.title}
                </h3>
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                  <span
                    className={`text-sm font-medium ${
                      stat.changeType === 'positive'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Charts Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"
        >
          <ChartPlaceholder title="Student Enrollment Trends" icon={LineChart} type="Line" />
          <ChartPlaceholder title="Course Distribution" icon={PieChart} type="Pie" />
        </motion.div>

        {/* Recent Activity & Course Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Recent Students */}
          <motion.div variants={itemVariants} className="glass-card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">
              Recent Students
            </h3>
            <div className="space-y-4">
              {studentsData.slice(0, 5).map((student) => (
                <div
                  key={student.id}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <img
                    src={student.photo}
                    alt={student.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-500">{student.course}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      student.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {student.status}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Course Statistics */}
          <motion.div variants={itemVariants} className="glass-card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">
              Course Statistics
            </h3>
            <div className="space-y-4">
              {coursesData.map((course, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      {course.name}
                    </span>
                    <span className="text-sm text-gray-500">
                      {course.students} students
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(course.students / 50) * 100}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Performance Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <ChartPlaceholder title="Performance Overview" icon={BarChart3} type="Bar" />
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
