import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, Calendar, MapPin, Book, Upload, ArrowLeft, Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { addStudent as addStudentToData } from '../data/students';

const AddStudent = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    course: '',
    year: '',
    dob: '',
    email: '',
    mobile: '',
    gender: '',
    address: '',
    photo: null
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const courses = [
    'Computer Science',
    'Data Science',
    'Software Engineering',
    'Cybersecurity',
    'Artificial Intelligence',
    'Information Technology'
  ];

  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
  const genders = ['Male', 'Female', 'Other'];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.course) newErrors.course = 'Course is required';
    if (!formData.year) newErrors.year = 'Year is required';
    if (!formData.dob) newErrors.dob = 'Date of birth is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.mobile.trim()) newErrors.mobile = 'Mobile number is required';
    else if (!/^\+?[\d\s-]{10,}$/.test(formData.mobile)) newErrors.mobile = 'Invalid mobile number';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      addToast('Please fix the errors before submitting', 'error');
      return;
    }

    setIsSubmitting(true);

    // Add student to localStorage
    try {
      addStudentToData({
        name: formData.name,
        course: formData.course,
        year: formData.year,
        dob: formData.dob,
        email: formData.email,
        mobile: formData.mobile,
        gender: formData.gender,
        address: formData.address,
        photo: formData.photo ? URL.createObjectURL(formData.photo) : null
      });

      setIsSubmitting(false);
      setShowSuccess(true);
      addToast('Student added successfully!', 'success');

      setTimeout(() => {
        navigate('/students');
      }, 2000);
    } catch (error) {
      setIsSubmitting(false);
      addToast('Failed to add student. Please try again.', 'error');
      console.error('Error adding student:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, photo: file }));
    }
  };

  const inputFields = [
    { name: 'name', label: 'Full Name', type: 'text', icon: User, placeholder: 'Enter full name' },
    { name: 'email', label: 'Email Address', type: 'email', icon: Mail, placeholder: 'Enter email address' },
    { name: 'mobile', label: 'Mobile Number', type: 'tel', icon: Phone, placeholder: '+1 234-567-8900' },
    { name: 'dob', label: 'Date of Birth', type: 'date', icon: Calendar },
    { name: 'address', label: 'Address', type: 'textarea', icon: MapPin, placeholder: 'Enter full address' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            to="/students"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Students
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900">
            Add New Student
          </h1>
          <p className="text-xl text-gray-600">
            Fill in the details to register a new student
          </p>
        </motion.div>

        {/* Success Animation */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="fixed inset-0 flex items-center justify-center z-50 bg-gray-900/50 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-white rounded-2xl p-8 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <Check className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Success!
                </h3>
                <p className="text-gray-600">
                  Student has been added successfully
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="glass-card p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Photo Upload */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Photo Upload
              </label>
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                  {formData.photo ? (
                    <img
                      src={URL.createObjectURL(formData.photo)}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-12 h-12 text-gray-400" />
                  )}
                </div>
                <div>
                  <label className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg cursor-pointer transition-colors">
                    <Upload className="w-4 h-4" />
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  <p className="text-sm text-gray-500 mt-2">
                    JPG, PNG or GIF (max 2MB)
                  </p>
                </div>
              </div>
            </div>

            {/* Input Fields */}
            {inputFields.map((field) => (
              <div key={field.name} className={field.name === 'address' ? 'md:col-span-2' : ''}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {field.label}
                </label>
                <div className="relative">
                  <field.icon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  {field.type === 'textarea' ? (
                    <textarea
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      rows={3}
                      className={`w-full pl-12 pr-4 py-3 rounded-xl border ${
                        errors[field.name]
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-gray-200 focus:ring-primary-500'
                      } bg-white text-gray-900 focus:ring-2 focus:border-transparent outline-none transition-all resize-none`}
                    />
                  ) : (
                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className={`w-full pl-12 pr-4 py-3 rounded-xl border ${
                        errors[field.name]
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-gray-200 focus:ring-primary-500'
                      } bg-white text-gray-900 focus:ring-2 focus:border-transparent outline-none transition-all`}
                    />
                  )}
                </div>
                {errors[field.name] && (
                  <p className="mt-1 text-sm text-red-500">{errors[field.name]}</p>
                )}
              </div>
            ))}

            {/* Course Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course
              </label>
              <div className="relative">
                <Book className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-4 py-3 rounded-xl border ${
                    errors.course
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-200 focus:ring-primary-500'
                  } bg-white text-gray-900 focus:ring-2 focus:border-transparent outline-none transition-all appearance-none cursor-pointer`}
                >
                  <option value="">Select Course</option>
                  {courses.map((course) => (
                    <option key={course} value={course}>{course}</option>
                  ))}
                </select>
              </div>
              {errors.course && (
                <p className="mt-1 text-sm text-red-500">{errors.course}</p>
              )}
            </div>

            {/* Year Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Year
              </label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-4 py-3 rounded-xl border ${
                    errors.year
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-200 focus:ring-primary-500'
                  } bg-white text-gray-900 focus:ring-2 focus:border-transparent outline-none transition-all appearance-none cursor-pointer`}
                >
                  <option value="">Select Year</option>
                  {years.map((year) => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>
              {errors.year && (
                <p className="mt-1 text-sm text-red-500">{errors.year}</p>
              )}
            </div>

            {/* Gender Dropdown */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gender
              </label>
              <div className="flex gap-4">
                {genders.map((gender) => (
                  <label key={gender} className="flex-1">
                    <input
                      type="radio"
                      name="gender"
                      value={gender}
                      checked={formData.gender === gender}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="p-4 rounded-xl border-2 border-gray-200 peer-checked:border-primary-500 peer-checked:bg-primary-50 cursor-pointer transition-all hover:border-gray-300">
                      <span className="text-gray-900 font-medium">{gender}</span>
                    </div>
                  </label>
                ))}
              </div>
              {errors.gender && (
                <p className="mt-1 text-sm text-red-500">{errors.gender}</p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8 flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Adding Student...
                </>
              ) : (
                'Add Student'
              )}
            </button>
            <Link
              to="/students"
              className="px-8 py-4 glass-card text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 text-center"
            >
              Cancel
            </Link>
          </div>
        </motion.form>
      </div>
    </div>
  );
};

export default AddStudent;
