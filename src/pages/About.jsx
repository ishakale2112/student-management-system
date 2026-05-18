import { motion } from 'framer-motion';
import { GraduationCap, Target, Shield, Users, Zap, Award } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Our Mission',
      description: 'To provide educational institutions with a modern, efficient, and user-friendly platform for managing student records and academic operations.',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Security First',
      description: 'We prioritize the security and privacy of student data with enterprise-grade encryption and compliance with data protection regulations.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'User-Centric Design',
      description: 'Built with educators and administrators in mind, our platform offers intuitive interfaces that require minimal training.',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Lightning Fast',
      description: 'Optimized for speed and performance, ensuring quick access to student information and seamless operations.',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Reliable Support',
      description: 'Dedicated support team available to assist with any questions or technical issues you may encounter.',
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: 'Educational Focus',
      description: 'Designed specifically for educational institutions, understanding the unique needs and challenges of academic management.',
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

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-gray-900">
            About Our System
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A modern Student Management System built to streamline educational institution operations
            and enhance the learning experience for everyone.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-8 mb-12 bg-white"
        >
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-4 text-gray-900">
                Empowering Education Through Technology
              </h2>
              <p className="text-gray-600 mb-4">
                Our Student Management System is designed to help educational institutions of all sizes
                manage their student data efficiently. From small schools to large universities, our platform
                scales to meet your needs.
              </p>
              <p className="text-gray-600">
                Built with modern web technologies, our system provides a seamless experience for
                administrators, teachers, and students alike. Focus on what matters most - education -
                while we handle the data management.
              </p>
            </div>
            <div className="flex-shrink-0">
              <div className="w-64 h-64 bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600 rounded-3xl flex items-center justify-center">
                <GraduationCap className="w-32 h-32 text-white" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card p-6 bg-white"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center mb-4">
                <div className="text-white">{feature.icon}</div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech Stack Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-8 bg-white"
        >
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-900">
            Built with Modern Technologies
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'React', color: 'from-cyan-500 to-blue-500' },
              { name: 'TailwindCSS', color: 'from-teal-500 to-cyan-500' },
              { name: 'Framer Motion', color: 'from-purple-500 to-pink-500' },
              { name: 'Lucide Icons', color: 'from-orange-500 to-red-500' },
            ].map((tech, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1 }}
                className="p-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl text-center bg-white"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${tech.color} rounded-lg mx-auto mb-3`} />
                <p className="font-semibold text-gray-900">{tech.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Educational Purpose */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 glass-card p-8 bg-white"
        >
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            Educational Purpose
          </h2>
          <p className="text-gray-600 mb-4">
            This project was created as a demonstration of modern web development practices and
            serves as an educational resource for students and developers interested in building
            full-stack applications.
          </p>
          <p className="text-gray-600">
            The system showcases best practices in React development, including component-based
            architecture, state management, routing, responsive design, and modern UI/UX patterns.
            It demonstrates how to create a professional-grade application suitable for real-world use.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
