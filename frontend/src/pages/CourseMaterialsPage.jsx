import React, { useState, useMemo, memo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBook, FiCalendar, FiMapPin, FiClock, FiSearch, FiUsers, FiTag, FiFilter, FiChevronRight, FiArrowLeft } from 'react-icons/fi';

const CourseMaterialsPage = () => {
  const [currentStep, setCurrentStep] = useState('program'); // 'program', 'year', 'courses'
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const programs = [
    {
      id: 'cs',
      name: 'Computer Science',
      icon: '💻',
      description: 'Software Development, AI, Data Science',
      color: 'from-maroon-600 to-maroon-800',
      bgColor: 'bg-maroon-50',
      yearsCount: 4
    },
    {
      id: 'it',
      name: 'Information Technology',
      icon: '🖥️',
      description: 'Networks, Systems, Web Development',
      color: 'from-maroon-500 to-maroon-700',
      bgColor: 'bg-maroon-50',
      yearsCount: 4
    },
    {
      id: 'engineering',
      name: 'Engineering',
      icon: '⚙️',
      description: 'Civil, Mechanical, Electrical Engineering',
      color: 'from-orange-500 to-red-600',
      bgColor: 'bg-orange-50',
      yearsCount: 5
    },
    {
      id: 'architecture',
      name: 'Architecture',
      icon: '🏗️',
      description: 'Building Design, Urban Planning',
      color: 'from-slate-500 to-gray-600',
      bgColor: 'bg-slate-50',
      yearsCount: 5
    },
    {
      id: 'business',
      name: 'Business Administration',
      icon: '💼',
      description: 'Management, Finance, Marketing',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50',
      yearsCount: 4
    },
    {
      id: 'accounting',
      name: 'Accountancy',
      icon: '💰',
      description: 'Financial Accounting, Auditing, Taxation',
      color: 'from-lime-500 to-green-600',
      bgColor: 'bg-lime-50',
      yearsCount: 4
    },
    {
      id: 'nursing',
      name: 'Nursing',
      icon: '⚕️',
      description: 'Healthcare, Medical Sciences',
      color: 'from-pink-500 to-rose-600',
      bgColor: 'bg-pink-50',
      yearsCount: 4
    },
    {
      id: 'pharmacy',
      name: 'Pharmacy',
      icon: '💊',
      description: 'Pharmaceutical Sciences, Drug Development',
      color: 'from-red-500 to-pink-600',
      bgColor: 'bg-red-50',
      yearsCount: 4
    },
    {
      id: 'education',
      name: 'Education',
      icon: '🎓',
      description: 'Teaching, Curriculum Development',
      color: 'from-purple-500 to-violet-600',
      bgColor: 'bg-purple-50',
      yearsCount: 4
    },
    {
      id: 'psychology',
      name: 'Psychology',
      icon: '🧠',
      description: 'Clinical, Counseling, Research',
      color: 'from-maroon-500 to-maroon-700',
      bgColor: 'bg-maroon-50',
      yearsCount: 4
    },
    {
      id: 'arts',
      name: 'Arts & Humanities',
      icon: '🎨',
      description: 'Fine Arts, Literature, History',
      color: 'from-yellow-500 to-orange-600',
      bgColor: 'bg-yellow-50',
      yearsCount: 4
    },
    {
      id: 'comms',
      name: 'Communication',
      icon: '📢',
      description: 'Mass Media, Journalism, PR',
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50',
      yearsCount: 4
    },
    {
      id: 'science',
      name: 'Natural Sciences',
      icon: '🔬',
      description: 'Biology, Chemistry, Physics',
      color: 'from-teal-500 to-green-600',
      bgColor: 'bg-teal-50',
      yearsCount: 4
    },
    {
      id: 'criminology',
      name: 'Criminology',
      icon: '🚔',
      description: 'Law Enforcement, Criminal Justice',
      color: 'from-indigo-500 to-purple-600',
      bgColor: 'bg-indigo-50',
      yearsCount: 4
    },
    {
      id: 'law',
      name: 'Law',
      icon: '⚖️',
      description: 'Legal Studies, Jurisprudence',
      color: 'from-gray-600 to-slate-700',
      bgColor: 'bg-gray-50',
      yearsCount: 4
    },
    {
      id: 'tourism',
      name: 'Tourism Management',
      icon: '✈️',
      description: 'Hospitality, Travel, Events',
      color: 'from-sky-400 to-cyan-500',
      bgColor: 'bg-sky-50',
      yearsCount: 4
    },
    {
      id: 'medicine',
      name: 'Medicine',
      icon: '🩺',
      description: 'Medical Practice, Clinical Sciences',
      color: 'from-red-600 to-rose-700',
      bgColor: 'bg-red-50',
      yearsCount: 6
    },
    {
      id: 'dentistry',
      name: 'Dentistry',
      icon: '🦷',
      description: 'Oral Health, Dental Surgery',
      color: 'from-maroon-500 to-maroon-700',
      bgColor: 'bg-maroon-50',
      yearsCount: 5
    },
    {
      id: 'veterinary',
      name: 'Veterinary Medicine',
      icon: '🐾',
      description: 'Animal Health, Veterinary Science',
      color: 'from-green-600 to-teal-700',
      bgColor: 'bg-green-50',
      yearsCount: 5
    },
    {
      id: 'agriculture',
      name: 'Agriculture',
      icon: '🌾',
      description: 'Crop Science, Agribusiness',
      color: 'from-lime-600 to-green-700',
      bgColor: 'bg-lime-50',
      yearsCount: 4
    },
    {
      id: 'forestry',
      name: 'Forestry',
      icon: '🌲',
      description: 'Forest Management, Environmental Conservation',
      color: 'from-emerald-600 to-green-800',
      bgColor: 'bg-emerald-50',
      yearsCount: 4
    },
    {
      id: 'maritime',
      name: 'Maritime Studies',
      icon: '⚓',
      description: 'Navigation, Marine Engineering',
      color: 'from-maroon-600 to-maroon-800',
      bgColor: 'bg-maroon-50',
      yearsCount: 4
    },
    {
      id: 'aviation',
      name: 'Aviation',
      icon: '✈️',
      description: 'Flight Operations, Aircraft Maintenance',
      color: 'from-sky-600 to-blue-700',
      bgColor: 'bg-sky-50',
      yearsCount: 4
    },
    {
      id: 'culinary',
      name: 'Culinary Arts',
      icon: '👨‍🍳',
      description: 'Food Service, Pastry Arts',
      color: 'from-orange-600 to-red-600',
      bgColor: 'bg-orange-50',
      yearsCount: 4
    },
    {
      id: 'music',
      name: 'Music',
      icon: '🎵',
      description: 'Performance, Composition, Music Education',
      color: 'from-violet-600 to-purple-700',
      bgColor: 'bg-violet-50',
      yearsCount: 4
    },
    {
      id: 'theater',
      name: 'Theater Arts',
      icon: '🎭',
      description: 'Acting, Directing, Production Design',
      color: 'from-fuchsia-600 to-pink-700',
      bgColor: 'bg-fuchsia-50',
      yearsCount: 4
    },
    {
      id: 'sports',
      name: 'Sports Science',
      icon: '⚽',
      description: 'Physical Education, Sports Management',
      color: 'from-green-700 to-teal-800',
      bgColor: 'bg-green-50',
      yearsCount: 4
    },
    {
      id: 'socialwork',
      name: 'Social Work',
      icon: '🤝',
      description: 'Community Development, Social Services',
      color: 'from-rose-600 to-pink-700',
      bgColor: 'bg-rose-50',
      yearsCount: 4
    },
    {
      id: 'political',
      name: 'Political Science',
      icon: '🏛️',
      description: 'Government, Public Policy, International Relations',
      color: 'from-slate-700 to-gray-800',
      bgColor: 'bg-slate-50',
      yearsCount: 4
    },
    {
      id: 'economics',
      name: 'Economics',
      icon: '📊',
      description: 'Macro/Microeconomics, Econometrics',
      color: 'from-emerald-700 to-teal-800',
      bgColor: 'bg-emerald-50',
      yearsCount: 4
    },
    {
      id: 'math',
      name: 'Mathematics',
      icon: '➗',
      description: 'Pure Math, Applied Math, Statistics',
      color: 'from-maroon-600 to-maroon-800',
      bgColor: 'bg-maroon-50',
      yearsCount: 4
    }
  ];

  const coursesData = {
    cs: {
      1: [
        {
          courseCode: 'CS 101',
          courseName: 'Introduction to Programming',
          professor: 'Dr. Maria Santos',
          schedule: 'MWF 9:00-10:30 AM',
          room: 'Room 301',
          books: [
            { title: 'Python Programming', author: 'John Smith', newPrice: 1499, usedPrice: 999, rentalPrice: 299 },
            { title: 'Introduction to Algorithms', author: 'Cormen et al.', newPrice: 2499, usedPrice: 1799, rentalPrice: 499 }
          ]
        },
        {
          courseCode: 'CS 102',
          courseName: 'Data Structures',
          professor: 'Dr. John Cruz',
          schedule: 'TTH 1:00-3:00 PM',
          room: 'Room 305',
          books: [
            { title: 'Data Structures in C++', author: 'Mark Weiss', newPrice: 1899, usedPrice: 1299, rentalPrice: 399 }
          ]
        },
        {
          courseCode: 'CS 103',
          courseName: 'Discrete Mathematics',
          professor: 'Prof. Albert Chan',
          schedule: 'MWF 1:00-2:30 PM',
          room: 'Room 310',
          books: [
            { title: 'Discrete Mathematics and Its Applications', author: 'Kenneth Rosen', newPrice: 2399, usedPrice: 1699, rentalPrice: 499 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'CS 201',
          courseName: 'Object-Oriented Programming',
          professor: 'Prof. Sarah Lim',
          schedule: 'MWF 2:00-3:30 PM',
          room: 'Room 302',
          books: [
            { title: 'Design Patterns', author: 'Gang of Four', newPrice: 2199, usedPrice: 1599, rentalPrice: 449 },
            { title: 'Clean Code', author: 'Robert Martin', newPrice: 1899, usedPrice: 1299, rentalPrice: 399 }
          ]
        },
        {
          courseCode: 'CS 202',
          courseName: 'Computer Architecture',
          professor: 'Dr. Raymond Lee',
          schedule: 'TTH 9:00-11:00 AM',
          room: 'Lab 305',
          books: [
            { title: 'Computer Organization and Design', author: 'Patterson & Hennessy', newPrice: 3199, usedPrice: 2299, rentalPrice: 649 }
          ]
        },
        {
          courseCode: 'CS 203',
          courseName: 'Web Development',
          professor: 'Prof. Jessica Ng',
          schedule: 'MWF 10:00-11:30 AM',
          room: 'Lab 308',
          books: [
            { title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', newPrice: 1599, usedPrice: 1099, rentalPrice: 349 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'CS 301',
          courseName: 'Database Systems',
          professor: 'Dr. Michael Tan',
          schedule: 'TTH 10:00-12:00 PM',
          room: 'Lab 201',
          books: [
            { title: 'Database System Concepts', author: 'Silberschatz', newPrice: 2699, usedPrice: 1899, rentalPrice: 549 }
          ]
        },
        {
          courseCode: 'CS 302',
          courseName: 'Operating Systems',
          professor: 'Dr. Paul Garcia',
          schedule: 'MWF 8:00-9:30 AM',
          room: 'Room 312',
          books: [
            { title: 'Operating System Concepts', author: 'Silberschatz et al.', newPrice: 2899, usedPrice: 2099, rentalPrice: 599 }
          ]
        },
        {
          courseCode: 'CS 303',
          courseName: 'Artificial Intelligence',
          professor: 'Dr. Linda Wang',
          schedule: 'TTH 2:00-4:00 PM',
          room: 'Lab 315',
          books: [
            { title: 'Artificial Intelligence: A Modern Approach', author: 'Russell & Norvig', newPrice: 3499, usedPrice: 2599, rentalPrice: 749 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'CS 401',
          courseName: 'Software Engineering',
          professor: 'Engr. Lisa Wong',
          schedule: 'MWF 3:00-5:00 PM',
          room: 'Room 401',
          books: [
            { title: 'Software Engineering', author: 'Ian Sommerville', newPrice: 2899, usedPrice: 2099, rentalPrice: 599 }
          ]
        },
        {
          courseCode: 'CS 402',
          courseName: 'Machine Learning',
          professor: 'Dr. Steven Chen',
          schedule: 'TTH 1:00-3:00 PM',
          room: 'Lab 405',
          books: [
            { title: 'Pattern Recognition and Machine Learning', author: 'Christopher Bishop', newPrice: 3799, usedPrice: 2799, rentalPrice: 849 }
          ]
        },
        {
          courseCode: 'CS 403',
          courseName: 'Computer Networks',
          professor: 'Prof. Angela Torres',
          schedule: 'MWF 11:00 AM-12:30 PM',
          room: 'Lab 410',
          books: [
            { title: 'Computer Networking: A Top-Down Approach', author: 'Kurose & Ross', newPrice: 2999, usedPrice: 2199, rentalPrice: 649 }
          ]
        }
      ]
    },
    it: {
      1: [
        {
          courseCode: 'IT 101',
          courseName: 'Introduction to Information Technology',
          professor: 'Prof. Mark Rivera',
          schedule: 'MWF 8:00-9:30 AM',
          room: 'Lab 201',
          books: [
            { title: 'Introduction to Information Systems', author: 'Rainer & Prince', newPrice: 1899, usedPrice: 1299, rentalPrice: 399 }
          ]
        },
        {
          courseCode: 'IT 102',
          courseName: 'Computer Fundamentals',
          professor: 'Prof. Nancy Cruz',
          schedule: 'TTH 10:00-11:30 AM',
          room: 'Lab 205',
          books: [
            { title: 'Computer Fundamentals', author: 'Peter Norton', newPrice: 1599, usedPrice: 1099, rentalPrice: 349 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'IT 201',
          courseName: 'Network Administration',
          professor: 'Engr. Robert Santos',
          schedule: 'MWF 1:00-3:00 PM',
          room: 'Lab 210',
          books: [
            { title: 'Network+ Guide to Networks', author: 'Jill West', newPrice: 2499, usedPrice: 1799, rentalPrice: 549 }
          ]
        },
        {
          courseCode: 'IT 202',
          courseName: 'Systems Analysis and Design',
          professor: 'Prof. Diana Reyes',
          schedule: 'TTH 2:00-4:00 PM',
          room: 'Room 215',
          books: [
            { title: 'Systems Analysis and Design', author: 'Kendall & Kendall', newPrice: 2699, usedPrice: 1899, rentalPrice: 599 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'IT 301',
          courseName: 'Web Systems and Technologies',
          professor: 'Prof. Kevin Lim',
          schedule: 'MWF 9:00-11:00 AM',
          room: 'Lab 301',
          books: [
            { title: 'Web Development and Design Foundations', author: 'Terry Felke-Morris', newPrice: 2299, usedPrice: 1599, rentalPrice: 499 }
          ]
        },
        {
          courseCode: 'IT 302',
          courseName: 'Database Management Systems',
          professor: 'Dr. Carlos Tan',
          schedule: 'TTH 10:00 AM-12:00 PM',
          room: 'Lab 305',
          books: [
            { title: 'Database Management Systems', author: 'Ramakrishnan & Gehrke', newPrice: 2899, usedPrice: 2099, rentalPrice: 629 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'IT 401',
          courseName: 'IT Project Management',
          professor: 'Prof. Maria Garcia',
          schedule: 'MWF 2:00-4:00 PM',
          room: 'Room 401',
          books: [
            { title: 'IT Project Management', author: 'Kathy Schwalbe', newPrice: 2599, usedPrice: 1899, rentalPrice: 579 }
          ]
        },
        {
          courseCode: 'IT 402',
          courseName: 'Cybersecurity',
          professor: 'Engr. Patrick Wong',
          schedule: 'TTH 1:00-3:00 PM',
          room: 'Lab 410',
          books: [
            { title: 'Cybersecurity Essentials', author: 'Charles Brooks', newPrice: 2799, usedPrice: 1999, rentalPrice: 599 }
          ]
        }
      ]
    },
    engineering: {
      1: [
        {
          courseCode: 'ENG 101',
          courseName: 'Engineering Drawing',
          professor: 'Engr. Carlos Reyes',
          schedule: 'MWF 8:00-10:00 AM',
          room: 'Lab 101',
          books: [
            { title: 'Engineering Graphics', author: 'Giesecke', newPrice: 1999, usedPrice: 1399, rentalPrice: 449 }
          ]
        },
        {
          courseCode: 'ENG 102',
          courseName: 'Engineering Mathematics I',
          professor: 'Prof. Ricardo Santos',
          schedule: 'TTH 9:00-11:00 AM',
          room: 'Room 105',
          books: [
            { title: 'Advanced Engineering Mathematics', author: 'Erwin Kreyszig', newPrice: 2899, usedPrice: 2099, rentalPrice: 629 }
          ]
        },
        {
          courseCode: 'ENG 103',
          courseName: 'Chemistry for Engineers',
          professor: 'Dr. Teresa Lim',
          schedule: 'MWF 1:00-3:00 PM',
          room: 'Lab 108',
          books: [
            { title: 'Chemistry: The Central Science', author: 'Brown et al.', newPrice: 3499, usedPrice: 2599, rentalPrice: 799 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'ENG 201',
          courseName: 'Circuit Analysis',
          professor: 'Engr. Juan Dela Cruz',
          schedule: 'TTH 1:00-3:00 PM',
          room: 'Lab 205',
          books: [
            { title: 'Fundamentals of Electric Circuits', author: 'Alexander & Sadiku', newPrice: 3299, usedPrice: 2399, rentalPrice: 699 }
          ]
        },
        {
          courseCode: 'ENG 202',
          courseName: 'Statics of Rigid Bodies',
          professor: 'Engr. Benjamin Torres',
          schedule: 'MWF 10:00 AM-12:00 PM',
          room: 'Room 210',
          books: [
            { title: 'Engineering Mechanics: Statics', author: 'Hibbeler', newPrice: 2899, usedPrice: 2099, rentalPrice: 599 }
          ]
        },
        {
          courseCode: 'ENG 203',
          courseName: 'Thermodynamics',
          professor: 'Dr. Fernando Cruz',
          schedule: 'TTH 8:00-10:00 AM',
          room: 'Room 215',
          books: [
            { title: 'Thermodynamics: An Engineering Approach', author: 'Cengel & Boles', newPrice: 3499, usedPrice: 2599, rentalPrice: 749 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'ENG 301',
          courseName: 'Fluid Mechanics',
          professor: 'Engr. Mario Gonzales',
          schedule: 'MWF 8:00-10:00 AM',
          room: 'Lab 301',
          books: [
            { title: 'Fluid Mechanics', author: 'Frank White', newPrice: 3199, usedPrice: 2299, rentalPrice: 679 }
          ]
        },
        {
          courseCode: 'ENG 302',
          courseName: 'Engineering Economics',
          professor: 'Prof. Anna Reyes',
          schedule: 'TTH 2:00-4:00 PM',
          room: 'Room 305',
          books: [
            { title: 'Engineering Economy', author: 'Sullivan et al.', newPrice: 2599, usedPrice: 1899, rentalPrice: 549 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'ENG 401',
          courseName: 'Design of Steel Structures',
          professor: 'Engr. Victor Manuel',
          schedule: 'MWF 1:00-3:00 PM',
          room: 'Lab 401',
          books: [
            { title: 'Steel Structures: Design and Behavior', author: 'Salmon & Johnson', newPrice: 3299, usedPrice: 2399, rentalPrice: 699 }
          ]
        },
        {
          courseCode: 'ENG 402',
          courseName: 'Power Plant Engineering',
          professor: 'Engr. Roberto Santos',
          schedule: 'TTH 10:00 AM-12:00 PM',
          room: 'Lab 405',
          books: [
            { title: 'Power Plant Engineering', author: 'P.K. Nag', newPrice: 2999, usedPrice: 2199, rentalPrice: 649 }
          ]
        }
      ],
      5: [
        {
          courseCode: 'ENG 501',
          courseName: 'Engineering Management',
          professor: 'Engr. Luis Rodriguez',
          schedule: 'MWF 9:00-11:00 AM',
          room: 'Room 501',
          books: [
            { title: 'Engineering Management', author: 'Babcock', newPrice: 2499, usedPrice: 1799, rentalPrice: 529 }
          ]
        }
      ]
    },
    architecture: {
      1: [
        {
          courseCode: 'ARC 101',
          courseName: 'Architectural Design I',
          professor: 'Arch. Sofia Martinez',
          schedule: 'TTH 8:00 AM-12:00 PM',
          room: 'Studio 101',
          books: [
            { title: 'Architecture: Form, Space, and Order', author: 'Francis Ching', newPrice: 2799, usedPrice: 1999, rentalPrice: 599 }
          ]
        },
        {
          courseCode: 'ARC 102',
          courseName: 'Architectural Graphics',
          professor: 'Arch. Miguel Santos',
          schedule: 'MWF 1:00-5:00 PM',
          room: 'Studio 105',
          books: [
            { title: 'Architectural Graphics', author: 'Francis Ching', newPrice: 2499, usedPrice: 1799, rentalPrice: 549 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'ARC 201',
          courseName: 'Architectural Design II',
          professor: 'Arch. Elena Cruz',
          schedule: 'TTH 1:00-5:00 PM',
          room: 'Studio 201',
          books: [
            { title: 'Design Basics', author: 'David Lauer', newPrice: 2299, usedPrice: 1599, rentalPrice: 499 }
          ]
        },
        {
          courseCode: 'ARC 202',
          courseName: 'Building Technology I',
          professor: 'Engr. Pedro Ramos',
          schedule: 'MWF 9:00-11:00 AM',
          room: 'Room 210',
          books: [
            { title: 'Building Construction Illustrated', author: 'Francis Ching', newPrice: 2899, usedPrice: 2099, rentalPrice: 629 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'ARC 301',
          courseName: 'Urban Planning',
          professor: 'Arch. Antonio Fernandez',
          schedule: 'TTH 2:00-5:00 PM',
          room: 'Studio 301',
          books: [
            { title: 'The Image of the City', author: 'Kevin Lynch', newPrice: 1999, usedPrice: 1399, rentalPrice: 429 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'ARC 401',
          courseName: 'Architectural Thesis I',
          professor: 'Arch. Carmen Lopez',
          schedule: 'MWF 8:00 AM-12:00 PM',
          room: 'Studio 401',
          books: [
            { title: 'A Pattern Language', author: 'Christopher Alexander', newPrice: 3199, usedPrice: 2299, rentalPrice: 679 }
          ]
        }
      ],
      5: [
        {
          courseCode: 'ARC 501',
          courseName: 'Architectural Thesis II',
          professor: 'Arch. Ricardo Villanueva',
          schedule: 'TTH 8:00 AM-12:00 PM',
          room: 'Studio 501',
          books: [
            { title: 'Towards a New Architecture', author: 'Le Corbusier', newPrice: 2199, usedPrice: 1599, rentalPrice: 479 }
          ]
        }
      ]
    },
    business: {
      1: [
        {
          courseCode: 'BUS 101',
          courseName: 'Business Fundamentals',
          professor: 'Prof. Ana Martinez',
          schedule: 'MWF 10:00-11:30 AM',
          room: 'Room 201',
          books: [
            { title: 'Introduction to Business', author: 'Pride & Hughes', newPrice: 1799, usedPrice: 1299, rentalPrice: 399 }
          ]
        },
        {
          courseCode: 'BUS 102',
          courseName: 'Principles of Economics',
          professor: 'Prof. Roberto Garcia',
          schedule: 'TTH 1:00-2:30 PM',
          room: 'Room 205',
          books: [
            { title: 'Principles of Economics', author: 'N. Gregory Mankiw', newPrice: 2599, usedPrice: 1899, rentalPrice: 549 }
          ]
        },
        {
          courseCode: 'BUS 103',
          courseName: 'Business Mathematics',
          professor: 'Prof. Linda Chen',
          schedule: 'MWF 8:00-9:30 AM',
          room: 'Room 208',
          books: [
            { title: 'Business Mathematics', author: 'Cleaves & Hobbs', newPrice: 1899, usedPrice: 1299, rentalPrice: 399 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'BUS 201',
          courseName: 'Marketing Management',
          professor: 'Prof. Catherine Lim',
          schedule: 'MWF 2:00-3:30 PM',
          room: 'Room 301',
          books: [
            { title: 'Marketing Management', author: 'Kotler & Keller', newPrice: 2599, usedPrice: 1899, rentalPrice: 549 }
          ]
        },
        {
          courseCode: 'BUS 202',
          courseName: 'Human Resource Management',
          professor: 'Prof. Daniel Cruz',
          schedule: 'TTH 10:00-11:30 AM',
          room: 'Room 305',
          books: [
            { title: 'Human Resource Management', author: 'Gary Dessler', newPrice: 2399, usedPrice: 1699, rentalPrice: 499 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'BUS 301',
          courseName: 'Financial Management',
          professor: 'Prof. Ana Reyes',
          schedule: 'MWF 2:00-3:30 PM',
          room: 'Room 402',
          books: [
            { title: 'Principles of Corporate Finance', author: 'Brealey, Myers & Allen', newPrice: 2999, usedPrice: 2199, rentalPrice: 599 },
            { title: 'Financial Accounting', author: 'Warren et al.', newPrice: 2499, usedPrice: 1799, rentalPrice: 499 }
          ]
        },
        {
          courseCode: 'BUS 302',
          courseName: 'Operations Management',
          professor: 'Prof. Fernando Tan',
          schedule: 'TTH 8:00-9:30 AM',
          room: 'Room 408',
          books: [
            { title: 'Operations Management', author: 'William Stevenson', newPrice: 2799, usedPrice: 1999, rentalPrice: 579 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'BUS 401',
          courseName: 'Strategic Management',
          professor: 'Prof. Victoria Santos',
          schedule: 'MWF 9:00-10:30 AM',
          room: 'Room 501',
          books: [
            { title: 'Strategic Management', author: 'Thompson et al.', newPrice: 2899, usedPrice: 2099, rentalPrice: 629 }
          ]
        },
        {
          courseCode: 'BUS 402',
          courseName: 'Business Ethics',
          professor: 'Prof. Emmanuel Reyes',
          schedule: 'TTH 2:00-3:30 PM',
          room: 'Room 505',
          books: [
            { title: 'Business Ethics', author: 'Manuel Velasquez', newPrice: 2199, usedPrice: 1599, rentalPrice: 479 }
          ]
        }
      ]
    },
    accounting: {
      1: [
        {
          courseCode: 'ACC 101',
          courseName: 'Fundamentals of Accounting',
          professor: 'Prof. Sandra Martinez',
          schedule: 'MWF 9:00-10:30 AM',
          room: 'Room 201',
          books: [
            { title: 'Accounting Principles', author: 'Weygandt et al.', newPrice: 2499, usedPrice: 1799, rentalPrice: 529 }
          ]
        },
        {
          courseCode: 'ACC 102',
          courseName: 'Financial Accounting I',
          professor: 'CPA Maria Santos',
          schedule: 'TTH 10:00-11:30 AM',
          room: 'Room 205',
          books: [
            { title: 'Financial Accounting', author: 'Warren et al.', newPrice: 2699, usedPrice: 1899, rentalPrice: 579 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'ACC 201',
          courseName: 'Financial Accounting II',
          professor: 'CPA Roberto Cruz',
          schedule: 'MWF 1:00-2:30 PM',
          room: 'Room 301',
          books: [
            { title: 'Intermediate Accounting', author: 'Kieso et al.', newPrice: 3299, usedPrice: 2399, rentalPrice: 699 }
          ]
        },
        {
          courseCode: 'ACC 202',
          courseName: 'Cost Accounting',
          professor: 'CPA Angela Lim',
          schedule: 'TTH 2:00-3:30 PM',
          room: 'Room 305',
          books: [
            { title: 'Cost Accounting', author: 'Horngren et al.', newPrice: 2899, usedPrice: 2099, rentalPrice: 629 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'ACC 301',
          courseName: 'Auditing Theory',
          professor: 'CPA Fernando Tan',
          schedule: 'MWF 8:00-9:30 AM',
          room: 'Room 401',
          books: [
            { title: 'Auditing and Assurance Services', author: 'Arens et al.', newPrice: 2999, usedPrice: 2199, rentalPrice: 649 }
          ]
        },
        {
          courseCode: 'ACC 302',
          courseName: 'Taxation',
          professor: 'CPA Gloria Reyes',
          schedule: 'TTH 9:00-10:30 AM',
          room: 'Room 405',
          books: [
            { title: 'Principles of Taxation', author: 'Valencia & Roxas', newPrice: 2299, usedPrice: 1599, rentalPrice: 499 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'ACC 401',
          courseName: 'Management Advisory Services',
          professor: 'CPA Patricia Garcia',
          schedule: 'MWF 2:00-3:30 PM',
          room: 'Room 501',
          books: [
            { title: 'Management Advisory Services', author: 'Agamata et al.', newPrice: 2499, usedPrice: 1799, rentalPrice: 549 }
          ]
        },
        {
          courseCode: 'ACC 402',
          courseName: 'Accounting Information Systems',
          professor: 'CPA Victor Manuel',
          schedule: 'TTH 1:00-2:30 PM',
          room: 'Lab 505',
          books: [
            { title: 'Accounting Information Systems', author: 'Romney & Steinbart', newPrice: 2799, usedPrice: 1999, rentalPrice: 599 }
          ]
        }
      ]
    },
    nursing: {
      1: [
        {
          courseCode: 'NUR 101',
          courseName: 'Fundamentals of Nursing',
          professor: 'Prof. Maria Garcia',
          schedule: 'TTH 8:00-12:00 PM',
          room: 'Nursing Lab',
          books: [
            { title: 'Fundamentals of Nursing', author: 'Potter & Perry', newPrice: 3499, usedPrice: 2599, rentalPrice: 799 }
          ]
        },
        {
          courseCode: 'NUR 102',
          courseName: 'Anatomy and Physiology I',
          professor: 'Dr. Carmen Santos',
          schedule: 'MWF 9:00-11:00 AM',
          room: 'Lab 105',
          books: [
            { title: 'Anatomy & Physiology', author: 'Tortora & Derrickson', newPrice: 3899, usedPrice: 2899, rentalPrice: 849 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'NUR 201',
          courseName: 'Medical-Surgical Nursing I',
          professor: 'Prof. Teresa Cruz',
          schedule: 'TTH 1:00-5:00 PM',
          room: 'Nursing Lab 201',
          books: [
            { title: 'Medical-Surgical Nursing', author: 'Lewis et al.', newPrice: 3999, usedPrice: 2999, rentalPrice: 899 }
          ]
        },
        {
          courseCode: 'NUR 202',
          courseName: 'Pharmacology',
          professor: 'Dr. Ricardo Tan',
          schedule: 'MWF 8:00-10:00 AM',
          room: 'Room 205',
          books: [
            { title: 'Pharmacology for Nurses', author: 'Adams et al.', newPrice: 3599, usedPrice: 2599, rentalPrice: 779 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'NUR 301',
          courseName: 'Maternal and Child Nursing',
          professor: 'Prof. Angela Reyes',
          schedule: 'TTH 8:00 AM-12:00 PM',
          room: 'Nursing Lab 301',
          books: [
            { title: 'Maternal and Child Health Nursing', author: 'Pillitteri', newPrice: 3799, usedPrice: 2799, rentalPrice: 849 }
          ]
        },
        {
          courseCode: 'NUR 302',
          courseName: 'Mental Health Nursing',
          professor: 'Dr. Patricia Lim',
          schedule: 'MWF 1:00-4:00 PM',
          room: 'Nursing Lab 305',
          books: [
            { title: 'Psychiatric Mental Health Nursing', author: 'Videbeck', newPrice: 3499, usedPrice: 2499, rentalPrice: 749 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'NUR 401',
          courseName: 'Community Health Nursing',
          professor: 'Prof. Gloria Santos',
          schedule: 'TTH 9:00 AM-1:00 PM',
          room: 'Nursing Lab 401',
          books: [
            { title: 'Community Health Nursing', author: 'Stanhope & Lancaster', newPrice: 3299, usedPrice: 2399, rentalPrice: 699 }
          ]
        },
        {
          courseCode: 'NUR 402',
          courseName: 'Nursing Leadership and Management',
          professor: 'Prof. Victoria Cruz',
          schedule: 'MWF 2:00-5:00 PM',
          room: 'Room 405',
          books: [
            { title: 'Leadership and Nursing Care Management', author: 'Huber', newPrice: 2999, usedPrice: 2199, rentalPrice: 649 }
          ]
        }
      ]
    },
    pharmacy: {
      1: [
        {
          courseCode: 'PHAR 101',
          courseName: 'Pharmaceutical Chemistry I',
          professor: 'Dr. Eduardo Santos',
          schedule: 'MWF 8:00-10:00 AM',
          room: 'Lab 101',
          books: [
            { title: 'Pharmaceutical Chemistry', author: 'Wilson & Gisvold', newPrice: 3599, usedPrice: 2599, rentalPrice: 779 }
          ]
        },
        {
          courseCode: 'PHAR 102',
          courseName: 'Pharmaceutical Botany',
          professor: 'Prof. Laura Cruz',
          schedule: 'TTH 1:00-3:00 PM',
          room: 'Lab 105',
          books: [
            { title: 'Pharmacognosy', author: 'Trease & Evans', newPrice: 3299, usedPrice: 2399, rentalPrice: 699 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'PHAR 201',
          courseName: 'Pharmaceutics I',
          professor: 'Dr. Rodrigo Tan',
          schedule: 'MWF 9:00-11:00 AM',
          room: 'Lab 201',
          books: [
            { title: 'Pharmaceutics: The Science of Dosage Form Design', author: 'Aulton', newPrice: 3799, usedPrice: 2799, rentalPrice: 849 }
          ]
        },
        {
          courseCode: 'PHAR 202',
          courseName: 'Pharmacology I',
          professor: 'Dr. Melissa Garcia',
          schedule: 'TTH 8:00-10:00 AM',
          room: 'Room 205',
          books: [
            { title: 'Pharmacology', author: 'Rang & Dale', newPrice: 3999, usedPrice: 2999, rentalPrice: 899 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'PHAR 301',
          courseName: 'Medicinal Chemistry',
          professor: 'Dr. Antonio Reyes',
          schedule: 'MWF 1:00-3:00 PM',
          room: 'Lab 301',
          books: [
            { title: 'Medicinal Chemistry', author: 'Patrick', newPrice: 3899, usedPrice: 2899, rentalPrice: 869 }
          ]
        },
        {
          courseCode: 'PHAR 302',
          courseName: 'Clinical Pharmacy',
          professor: 'Dr. Beatriz Santos',
          schedule: 'TTH 2:00-4:00 PM',
          room: 'Room 305',
          books: [
            { title: 'Clinical Pharmacy and Therapeutics', author: 'Walker & Edwards', newPrice: 3599, usedPrice: 2599, rentalPrice: 779 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'PHAR 401',
          courseName: 'Hospital Pharmacy',
          professor: 'Dr. Carlos Lim',
          schedule: 'MWF 8:00-10:00 AM',
          room: 'Pharmacy Lab',
          books: [
            { title: 'Hospital Pharmacy', author: 'Hassan', newPrice: 3299, usedPrice: 2399, rentalPrice: 699 }
          ]
        },
        {
          courseCode: 'PHAR 402',
          courseName: 'Pharmaceutical Jurisprudence',
          professor: 'Atty. Ramon Cruz',
          schedule: 'TTH 10:00 AM-12:00 PM',
          room: 'Room 405',
          books: [
            { title: 'Pharmacy Law and Practice', author: 'Appelbe & Wingfield', newPrice: 2799, usedPrice: 1999, rentalPrice: 599 }
          ]
        }
      ]
    },
    education: {
      1: [
        {
          courseCode: 'EDU 101',
          courseName: 'Foundations of Education',
          professor: 'Dr. Rosa Santos',
          schedule: 'MWF 1:00-2:30 PM',
          room: 'Room 501',
          books: [
            { title: 'Introduction to Teaching', author: 'Kauchak & Eggen', newPrice: 1899, usedPrice: 1299, rentalPrice: 399 }
          ]
        },
        {
          courseCode: 'EDU 102',
          courseName: 'Child and Adolescent Development',
          professor: 'Prof. Carmen Lim',
          schedule: 'TTH 9:00-10:30 AM',
          room: 'Room 505',
          books: [
            { title: 'Child Development', author: 'Berk', newPrice: 2399, usedPrice: 1699, rentalPrice: 499 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'EDU 201',
          courseName: 'Curriculum Development',
          professor: 'Dr. Fernando Cruz',
          schedule: 'MWF 10:00-11:30 AM',
          room: 'Room 601',
          books: [
            { title: 'Curriculum Development', author: 'Oliva', newPrice: 2199, usedPrice: 1599, rentalPrice: 479 }
          ]
        },
        {
          courseCode: 'EDU 202',
          courseName: 'Educational Psychology',
          professor: 'Dr. Maria Garcia',
          schedule: 'TTH 2:00-3:30 PM',
          room: 'Room 605',
          books: [
            { title: 'Educational Psychology', author: 'Woolfolk', newPrice: 2499, usedPrice: 1799, rentalPrice: 529 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'EDU 301',
          courseName: 'Assessment of Learning',
          professor: 'Prof. Victoria Reyes',
          schedule: 'MWF 8:00-9:30 AM',
          room: 'Room 701',
          books: [
            { title: 'Classroom Assessment', author: 'McMillan', newPrice: 2299, usedPrice: 1599, rentalPrice: 499 }
          ]
        },
        {
          courseCode: 'EDU 302',
          courseName: 'Teaching Mathematics',
          professor: 'Prof. Roberto Tan',
          schedule: 'TTH 10:00-11:30 AM',
          room: 'Room 705',
          books: [
            { title: 'Elementary and Middle School Mathematics', author: 'Van de Walle', newPrice: 2599, usedPrice: 1899, rentalPrice: 549 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'EDU 401',
          courseName: 'Practicum Teaching',
          professor: 'Prof. Angela Santos',
          schedule: 'Full Day',
          room: 'Various Schools',
          books: [
            { title: 'The First Days of School', author: 'Wong & Wong', newPrice: 1799, usedPrice: 1299, rentalPrice: 399 }
          ]
        },
        {
          courseCode: 'EDU 402',
          courseName: 'Educational Management',
          professor: 'Dr. Luis Rodriguez',
          schedule: 'MWF 2:00-3:30 PM',
          room: 'Room 801',
          books: [
            { title: 'Educational Leadership', author: 'Northouse', newPrice: 2199, usedPrice: 1599, rentalPrice: 479 }
          ]
        }
      ]
    },
    psychology: {
      1: [
        {
          courseCode: 'PSY 101',
          courseName: 'General Psychology',
          professor: 'Dr. James Lim',
          schedule: 'TTH 2:00-3:30 PM',
          room: 'Room 301',
          books: [
            { title: 'Psychology', author: 'David Myers', newPrice: 2299, usedPrice: 1699, rentalPrice: 499 }
          ]
        },
        {
          courseCode: 'PSY 102',
          courseName: 'Theories of Personality',
          professor: 'Dr. Sandra Cruz',
          schedule: 'MWF 9:00-10:30 AM',
          room: 'Room 305',
          books: [
            { title: 'Theories of Personality', author: 'Feist & Feist', newPrice: 2499, usedPrice: 1799, rentalPrice: 529 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'PSY 201',
          courseName: 'Abnormal Psychology',
          professor: 'Dr. Patricia Garcia',
          schedule: 'TTH 10:00-11:30 AM',
          room: 'Room 401',
          books: [
            { title: 'Abnormal Psychology', author: 'Barlow & Durand', newPrice: 2799, usedPrice: 1999, rentalPrice: 599 }
          ]
        },
        {
          courseCode: 'PSY 202',
          courseName: 'Developmental Psychology',
          professor: 'Prof. Maria Santos',
          schedule: 'MWF 1:00-2:30 PM',
          room: 'Room 405',
          books: [
            { title: 'Lifespan Development', author: 'Santrock', newPrice: 2599, usedPrice: 1899, rentalPrice: 549 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'PSY 301',
          courseName: 'Clinical Psychology',
          professor: 'Dr. Ricardo Tan',
          schedule: 'TTH 8:00-9:30 AM',
          room: 'Clinic 301',
          books: [
            { title: 'Clinical Psychology', author: 'Trull & Prinstein', newPrice: 2899, usedPrice: 2099, rentalPrice: 629 }
          ]
        },
        {
          courseCode: 'PSY 302',
          courseName: 'Psychological Testing',
          professor: 'Dr. Angela Reyes',
          schedule: 'MWF 10:00-11:30 AM',
          room: 'Lab 305',
          books: [
            { title: 'Psychological Testing and Assessment', author: 'Cohen & Swerdlik', newPrice: 2699, usedPrice: 1899, rentalPrice: 579 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'PSY 401',
          courseName: 'Counseling Psychology',
          professor: 'Dr. Fernando Cruz',
          schedule: 'TTH 2:00-3:30 PM',
          room: 'Clinic 401',
          books: [
            { title: 'Counseling Psychology', author: 'Gelso & Fretz', newPrice: 2799, usedPrice: 1999, rentalPrice: 599 }
          ]
        },
        {
          courseCode: 'PSY 402',
          courseName: 'Organizational Psychology',
          professor: 'Prof. Victoria Lim',
          schedule: 'MWF 8:00-9:30 AM',
          room: 'Room 501',
          books: [
            { title: 'Industrial/Organizational Psychology', author: 'Muchinsky', newPrice: 2599, usedPrice: 1899, rentalPrice: 549 }
          ]
        }
      ]
    },
    arts: {
      1: [
        {
          courseCode: 'ART 101',
          courseName: 'Art Appreciation',
          professor: 'Prof. Elena Cruz',
          schedule: 'MWF 3:00-5:00 PM',
          room: 'Art Studio',
          books: [
            { title: 'Art Through the Ages', author: 'Gardner', newPrice: 2599, usedPrice: 1899, rentalPrice: 549 }
          ]
        },
        {
          courseCode: 'ART 102',
          courseName: 'Drawing I',
          professor: 'Prof. Miguel Santos',
          schedule: 'TTH 1:00-4:00 PM',
          room: 'Art Studio 102',
          books: [
            { title: 'Drawing on the Right Side of the Brain', author: 'Betty Edwards', newPrice: 1799, usedPrice: 1299, rentalPrice: 399 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'ART 201',
          courseName: 'Painting Techniques',
          professor: 'Prof. Sofia Martinez',
          schedule: 'MWF 9:00 AM-12:00 PM',
          room: 'Art Studio 201',
          books: [
            { title: 'The Art of Painting', author: 'Various', newPrice: 2299, usedPrice: 1599, rentalPrice: 479 }
          ]
        },
        {
          courseCode: 'ART 202',
          courseName: 'Sculpture',
          professor: 'Prof. Antonio Reyes',
          schedule: 'TTH 8:00-11:00 AM',
          room: 'Sculpture Studio',
          books: [
            { title: 'Sculpture: Principles and Practice', author: 'Verhelst', newPrice: 2499, usedPrice: 1799, rentalPrice: 529 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'ART 301',
          courseName: 'Digital Art',
          professor: 'Prof. Laura Garcia',
          schedule: 'MWF 1:00-4:00 PM',
          room: 'Digital Lab 301',
          books: [
            { title: 'Digital Art', author: 'Christiane Paul', newPrice: 2199, usedPrice: 1599, rentalPrice: 469 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'ART 401',
          courseName: 'Art Thesis',
          professor: 'Prof. Carmen Lopez',
          schedule: 'Flexible',
          room: 'Art Studio 401',
          books: [
            { title: 'Art & Fear', author: 'Bayles & Orland', newPrice: 1299, usedPrice: 899, rentalPrice: 299 }
          ]
        }
      ]
    },
    comms: {
      1: [
        {
          courseCode: 'COM 101',
          courseName: 'Introduction to Communication',
          professor: 'Prof. Rachel Tan',
          schedule: 'MWF 9:00-10:30 AM',
          room: 'Room 301',
          books: [
            { title: 'Communication in the Real World', author: 'University of Minnesota', newPrice: 1899, usedPrice: 1299, rentalPrice: 399 }
          ]
        },
        {
          courseCode: 'COM 102',
          courseName: 'Writing for Mass Media',
          professor: 'Prof. Daniel Cruz',
          schedule: 'TTH 1:00-2:30 PM',
          room: 'Room 305',
          books: [
            { title: 'News Reporting and Writing', author: 'Missouri Group', newPrice: 2299, usedPrice: 1599, rentalPrice: 479 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'COM 201',
          courseName: 'Broadcast Journalism',
          professor: 'Prof. Katherine Lim',
          schedule: 'MWF 10:00-11:30 AM',
          room: 'TV Studio',
          books: [
            { title: 'Broadcast Journalism', author: 'Barnas', newPrice: 2499, usedPrice: 1799, rentalPrice: 529 }
          ]
        },
        {
          courseCode: 'COM 202',
          courseName: 'Public Relations',
          professor: 'Prof. Amanda Santos',
          schedule: 'TTH 8:00-9:30 AM',
          room: 'Room 401',
          books: [
            { title: 'Public Relations Strategies and Tactics', author: 'Wilcox & Cameron', newPrice: 2599, usedPrice: 1899, rentalPrice: 549 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'COM 301',
          courseName: 'Film and Video Production',
          professor: 'Prof. Victor Garcia',
          schedule: 'MWF 1:00-4:00 PM',
          room: 'Media Lab',
          books: [
            { title: 'The Filmmaker\'s Handbook', author: 'Ascher & Pincus', newPrice: 2899, usedPrice: 2099, rentalPrice: 629 }
          ]
        },
        {
          courseCode: 'COM 302',
          courseName: 'Digital Marketing',
          professor: 'Prof. Nicole Reyes',
          schedule: 'TTH 2:00-3:30 PM',
          room: 'Lab 305',
          books: [
            { title: 'Digital Marketing Excellence', author: 'Chaffey & Ellis-Chadwick', newPrice: 2399, usedPrice: 1699, rentalPrice: 499 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'COM 401',
          courseName: 'Communication Research',
          professor: 'Dr. Roberto Tan',
          schedule: 'MWF 9:00-10:30 AM',
          room: 'Room 501',
          books: [
            { title: 'Communication Research', author: 'Frey et al.', newPrice: 2699, usedPrice: 1899, rentalPrice: 579 }
          ]
        }
      ]
    },
    science: {
      1: [
        {
          courseCode: 'CHEM 101',
          courseName: 'General Chemistry I',
          professor: 'Dr. Patricia Lim',
          schedule: 'TTH 10:00 AM-12:00 PM',
          room: 'Lab 101',
          books: [
            { title: 'Chemistry: The Central Science', author: 'Brown et al.', newPrice: 3499, usedPrice: 2599, rentalPrice: 799 }
          ]
        },
        {
          courseCode: 'BIO 101',
          courseName: 'General Biology I',
          professor: 'Dr. Carmen Santos',
          schedule: 'MWF 8:00-10:00 AM',
          room: 'Lab 105',
          books: [
            { title: 'Biology', author: 'Campbell et al.', newPrice: 3299, usedPrice: 2399, rentalPrice: 699 }
          ]
        },
        {
          courseCode: 'PHYS 101',
          courseName: 'General Physics I',
          professor: 'Dr. Ricardo Cruz',
          schedule: 'TTH 1:00-3:00 PM',
          room: 'Lab 108',
          books: [
            { title: 'Physics for Scientists and Engineers', author: 'Serway & Jewett', newPrice: 3799, usedPrice: 2799, rentalPrice: 849 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'CHEM 201',
          courseName: 'Organic Chemistry',
          professor: 'Dr. Robert Tan',
          schedule: 'MWF 1:00-3:00 PM',
          room: 'Lab 102',
          books: [
            { title: 'Organic Chemistry', author: 'Wade', newPrice: 3999, usedPrice: 2899, rentalPrice: 899 }
          ]
        },
        {
          courseCode: 'BIO 201',
          courseName: 'Genetics',
          professor: 'Dr. Maria Garcia',
          schedule: 'TTH 9:00-11:00 AM',
          room: 'Lab 205',
          books: [
            { title: 'Genetics: Analysis of Genes and Genomes', author: 'Hartl & Jones', newPrice: 3599, usedPrice: 2599, rentalPrice: 779 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'CHEM 301',
          courseName: 'Physical Chemistry',
          professor: 'Dr. Fernando Reyes',
          schedule: 'MWF 8:00-10:00 AM',
          room: 'Lab 301',
          books: [
            { title: 'Physical Chemistry', author: 'Atkins & de Paula', newPrice: 3899, usedPrice: 2899, rentalPrice: 869 }
          ]
        },
        {
          courseCode: 'BIO 301',
          courseName: 'Molecular Biology',
          professor: 'Dr. Angela Tan',
          schedule: 'TTH 10:00 AM-12:00 PM',
          room: 'Lab 305',
          books: [
            { title: 'Molecular Biology of the Cell', author: 'Alberts et al.', newPrice: 4299, usedPrice: 3199, rentalPrice: 949 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'CHEM 401',
          courseName: 'Biochemistry',
          professor: 'Dr. Victoria Santos',
          schedule: 'MWF 9:00-11:00 AM',
          room: 'Lab 401',
          books: [
            { title: 'Biochemistry', author: 'Berg et al.', newPrice: 3999, usedPrice: 2999, rentalPrice: 899 }
          ]
        },
        {
          courseCode: 'BIO 401',
          courseName: 'Ecology',
          professor: 'Dr. Eduardo Cruz',
          schedule: 'TTH 1:00-3:00 PM',
          room: 'Lab 405',
          books: [
            { title: 'Ecology: Concepts and Applications', author: 'Molles', newPrice: 3299, usedPrice: 2399, rentalPrice: 699 }
          ]
        }
      ]
    },
    criminology: {
      1: [
        {
          courseCode: 'CRIM 101',
          courseName: 'Introduction to Criminology',
          professor: 'Prof. Ramon Santos',
          schedule: 'MWF 8:00-9:30 AM',
          room: 'Room 301',
          books: [
            { title: 'Criminology', author: 'Siegel', newPrice: 2499, usedPrice: 1799, rentalPrice: 529 }
          ]
        },
        {
          courseCode: 'CRIM 102',
          courseName: 'Law Enforcement Administration',
          professor: 'Col. Roberto Cruz',
          schedule: 'TTH 10:00-11:30 AM',
          room: 'Room 305',
          books: [
            { title: 'Police Administration', author: 'Swanson et al.', newPrice: 2699, usedPrice: 1899, rentalPrice: 579 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'CRIM 201',
          courseName: 'Criminal Law',
          professor: 'Atty. Maria Garcia',
          schedule: 'MWF 1:00-2:30 PM',
          room: 'Room 401',
          books: [
            { title: 'Criminal Law', author: 'Samaha', newPrice: 2799, usedPrice: 1999, rentalPrice: 599 }
          ]
        },
        {
          courseCode: 'CRIM 202',
          courseName: 'Forensic Science',
          professor: 'Dr. Patricia Tan',
          schedule: 'TTH 8:00-10:00 AM',
          room: 'Forensic Lab',
          books: [
            { title: 'Criminalistics: An Introduction to Forensic Science', author: 'Saferstein', newPrice: 3199, usedPrice: 2299, rentalPrice: 679 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'CRIM 301',
          courseName: 'Criminal Investigation',
          professor: 'Insp. Fernando Reyes',
          schedule: 'MWF 9:00-11:00 AM',
          room: 'Room 501',
          books: [
            { title: 'Criminal Investigation', author: 'Swanson et al.', newPrice: 2899, usedPrice: 2099, rentalPrice: 629 }
          ]
        },
        {
          courseCode: 'CRIM 302',
          courseName: 'Correctional Administration',
          professor: 'Prof. Angela Santos',
          schedule: 'TTH 2:00-3:30 PM',
          room: 'Room 505',
          books: [
            { title: 'Corrections: The Fundamentals', author: 'Alarid & Reichel', newPrice: 2599, usedPrice: 1899, rentalPrice: 549 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'CRIM 401',
          courseName: 'Criminal Justice Research',
          professor: 'Dr. Victor Lim',
          schedule: 'MWF 10:00-11:30 AM',
          room: 'Room 601',
          books: [
            { title: 'Research Methods in Criminal Justice', author: 'Hagan', newPrice: 2699, usedPrice: 1899, rentalPrice: 579 }
          ]
        }
      ]
    },
    law: {
      1: [
        {
          courseCode: 'LAW 101',
          courseName: 'Persons and Family Relations',
          professor: 'Atty. Ricardo Santos',
          schedule: 'MWF 8:00-9:30 AM',
          room: 'Room 401',
          books: [
            { title: 'Civil Law Reviewer', author: 'Sta. Maria', newPrice: 2999, usedPrice: 2199, rentalPrice: 649 }
          ]
        },
        {
          courseCode: 'LAW 102',
          courseName: 'Obligations and Contracts',
          professor: 'Atty. Carmen Cruz',
          schedule: 'TTH 10:00-11:30 AM',
          room: 'Room 405',
          books: [
            { title: 'Obligations and Contracts', author: 'Tolentino', newPrice: 2799, usedPrice: 1999, rentalPrice: 599 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'LAW 201',
          courseName: 'Property',
          professor: 'Atty. Fernando Garcia',
          schedule: 'MWF 1:00-2:30 PM',
          room: 'Room 501',
          books: [
            { title: 'Property Law', author: 'Paras', newPrice: 2899, usedPrice: 2099, rentalPrice: 629 }
          ]
        },
        {
          courseCode: 'LAW 202',
          courseName: 'Criminal Law I',
          professor: 'Atty. Maria Reyes',
          schedule: 'TTH 8:00-9:30 AM',
          room: 'Room 505',
          books: [
            { title: 'Revised Penal Code', author: 'Reyes', newPrice: 2699, usedPrice: 1899, rentalPrice: 579 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'LAW 301',
          courseName: 'Constitutional Law I',
          professor: 'Atty. Roberto Tan',
          schedule: 'MWF 9:00-10:30 AM',
          room: 'Room 601',
          books: [
            { title: 'Constitutional Law', author: 'Bernas', newPrice: 3199, usedPrice: 2299, rentalPrice: 679 }
          ]
        },
        {
          courseCode: 'LAW 302',
          courseName: 'Commercial Law',
          professor: 'Atty. Victoria Santos',
          schedule: 'TTH 2:00-3:30 PM',
          room: 'Room 605',
          books: [
            { title: 'Commercial Law Review', author: 'Villanueva', newPrice: 2899, usedPrice: 2099, rentalPrice: 629 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'LAW 401',
          courseName: 'Legal Ethics',
          professor: 'Atty. Eduardo Cruz',
          schedule: 'MWF 8:00-9:30 AM',
          room: 'Room 701',
          books: [
            { title: 'Legal and Judicial Ethics', author: 'Agpalo', newPrice: 2299, usedPrice: 1599, rentalPrice: 479 }
          ]
        },
        {
          courseCode: 'LAW 402',
          courseName: 'Taxation Law',
          professor: 'Atty. Patricia Garcia',
          schedule: 'TTH 10:00-11:30 AM',
          room: 'Room 705',
          books: [
            { title: 'Tax Law and Jurisprudence', author: 'De Leon', newPrice: 2799, usedPrice: 1999, rentalPrice: 599 }
          ]
        }
      ]
    },
    tourism: {
      1: [
        {
          courseCode: 'TOU 101',
          courseName: 'Introduction to Tourism',
          professor: 'Prof. Sophia Martinez',
          schedule: 'MWF 9:00-10:30 AM',
          room: 'Room 301',
          books: [
            { title: 'Tourism: Principles and Practice', author: 'Cooper et al.', newPrice: 2299, usedPrice: 1599, rentalPrice: 479 }
          ]
        },
        {
          courseCode: 'TOU 102',
          courseName: 'Hospitality Management',
          professor: 'Prof. Miguel Santos',
          schedule: 'TTH 1:00-2:30 PM',
          room: 'Room 305',
          books: [
            { title: 'Hospitality Management and Organizational Behavior', author: 'Woods', newPrice: 2499, usedPrice: 1799, rentalPrice: 529 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'TOU 201',
          courseName: 'Travel and Tour Operations',
          professor: 'Prof. Elena Cruz',
          schedule: 'MWF 10:00-11:30 AM',
          room: 'Room 401',
          books: [
            { title: 'Tour Operations Management', author: 'Holloway', newPrice: 2399, usedPrice: 1699, rentalPrice: 499 }
          ]
        },
        {
          courseCode: 'TOU 202',
          courseName: 'Front Office Operations',
          professor: 'Prof. Antonio Reyes',
          schedule: 'TTH 8:00-9:30 AM',
          room: 'Hotel Lab',
          books: [
            { title: 'Front Office Management', author: 'Bardi', newPrice: 2199, usedPrice: 1599, rentalPrice: 469 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'TOU 301',
          courseName: 'Food and Beverage Management',
          professor: 'Chef Laura Garcia',
          schedule: 'MWF 1:00-4:00 PM',
          room: 'Culinary Lab',
          books: [
            { title: 'Food and Beverage Management', author: 'Davis et al.', newPrice: 2599, usedPrice: 1899, rentalPrice: 549 }
          ]
        },
        {
          courseCode: 'TOU 302',
          courseName: 'Event Management',
          professor: 'Prof. Nicole Tan',
          schedule: 'TTH 2:00-3:30 PM',
          room: 'Room 505',
          books: [
            { title: 'Event Management', author: 'Bowdin et al.', newPrice: 2399, usedPrice: 1699, rentalPrice: 499 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'TOU 401',
          courseName: 'Tourism Planning and Development',
          professor: 'Prof. Roberto Cruz',
          schedule: 'MWF 9:00-10:30 AM',
          room: 'Room 601',
          books: [
            { title: 'Tourism Planning', author: 'Getz', newPrice: 2699, usedPrice: 1899, rentalPrice: 579 }
          ]
        },
        {
          courseCode: 'TOU 402',
          courseName: 'Sustainable Tourism',
          professor: 'Dr. Angela Santos',
          schedule: 'TTH 10:00-11:30 AM',
          room: 'Room 605',
          books: [
            { title: 'Sustainable Tourism', author: 'Swarbrooke', newPrice: 2499, usedPrice: 1799, rentalPrice: 529 }
          ]
        }
      ]
    },
    medicine: {
      1: [
        {
          courseCode: 'MED 101',
          courseName: 'Human Anatomy',
          professor: 'Dr. Ricardo Santos',
          schedule: 'MWF 8:00-11:00 AM',
          room: 'Anatomy Lab',
          books: [
            { title: 'Gray\'s Anatomy', author: 'Standring', newPrice: 4999, usedPrice: 3699, rentalPrice: 999 }
          ]
        },
        {
          courseCode: 'MED 102',
          courseName: 'Medical Biochemistry',
          professor: 'Dr. Carmen Cruz',
          schedule: 'TTH 1:00-4:00 PM',
          room: 'Lab 105',
          books: [
            { title: 'Harper\'s Illustrated Biochemistry', author: 'Murray et al.', newPrice: 3999, usedPrice: 2999, rentalPrice: 899 }
          ]
        }
      ],
      2: [
        {
          courseCode: 'MED 201',
          courseName: 'Physiology',
          professor: 'Dr. Fernando Garcia',
          schedule: 'MWF 9:00 AM-12:00 PM',
          room: 'Lab 201',
          books: [
            { title: 'Guyton and Hall Textbook of Medical Physiology', author: 'Hall', newPrice: 4499, usedPrice: 3299, rentalPrice: 949 }
          ]
        },
        {
          courseCode: 'MED 202',
          courseName: 'Pathology',
          professor: 'Dr. Maria Reyes',
          schedule: 'TTH 8:00-11:00 AM',
          room: 'Pathology Lab',
          books: [
            { title: 'Robbins Basic Pathology', author: 'Kumar et al.', newPrice: 4299, usedPrice: 3199, rentalPrice: 929 }
          ]
        }
      ],
      3: [
        {
          courseCode: 'MED 301',
          courseName: 'Pharmacology',
          professor: 'Dr. Roberto Tan',
          schedule: 'MWF 1:00-4:00 PM',
          room: 'Room 301',
          books: [
            { title: 'Goodman & Gilman\'s Pharmacology', author: 'Brunton et al.', newPrice: 4799, usedPrice: 3599, rentalPrice: 999 }
          ]
        },
        {
          courseCode: 'MED 302',
          courseName: 'Microbiology',
          professor: 'Dr. Patricia Santos',
          schedule: 'TTH 9:00 AM-12:00 PM',
          room: 'Microbiology Lab',
          books: [
            { title: 'Medical Microbiology', author: 'Murray et al.', newPrice: 3999, usedPrice: 2999, rentalPrice: 899 }
          ]
        }
      ],
      4: [
        {
          courseCode: 'MED 401',
          courseName: 'Internal Medicine',
          professor: 'Dr. Victoria Cruz',
          schedule: 'Hospital Rotation',
          room: 'Teaching Hospital',
          books: [
            { title: 'Harrison\'s Principles of Internal Medicine', author: 'Jameson et al.', newPrice: 5499, usedPrice: 4099, rentalPrice: 1149 }
          ]
        },
        {
          courseCode: 'MED 402',
          courseName: 'Surgery',
          professor: 'Dr. Eduardo Garcia',
          schedule: 'Hospital Rotation',
          room: 'Teaching Hospital',
          books: [
            { title: 'Sabiston Textbook of Surgery', author: 'Townsend et al.', newPrice: 5299, usedPrice: 3899, rentalPrice: 1099 }
          ]
        }
      ],
      5: [
        {
          courseCode: 'MED 501',
          courseName: 'Pediatrics',
          professor: 'Dr. Angela Reyes',
          schedule: 'Hospital Rotation',
          room: 'Teaching Hospital',
          books: [
            { title: 'Nelson Textbook of Pediatrics', author: 'Kliegman et al.', newPrice: 4999, usedPrice: 3699, rentalPrice: 999 }
          ]
        }
      ],
      6: [
        {
          courseCode: 'MED 601',
          courseName: 'Clinical Clerkship',
          professor: 'Various Consultants',
          schedule: 'Full Time Hospital',
          room: 'Teaching Hospital',
          books: [
            { title: 'Clinical Medicine', author: 'Kumar & Clark', newPrice: 5799, usedPrice: 4299, rentalPrice: 1199 }
          ]
        }
      ]
    }
  };

  const handleProgramSelect = (program) => {
    setSelectedProgram(program);
    setCurrentStep('year');
  };

  const handleYearSelect = (year) => {
    setSelectedYear(year);
    setCurrentStep('courses');
  };

  const handleBack = () => {
    if (currentStep === 'courses') {
      setCurrentStep('year');
      setSelectedYear(null);
    } else if (currentStep === 'year') {
      setCurrentStep('program');
      setSelectedProgram(null);
    }
  };

  const calculateTotalCost = (books, type = 'new') => {
    return books.reduce((sum, book) => {
      if (type === 'new') return sum + book.newPrice;
      if (type === 'used') return sum + book.usedPrice;
      if (type === 'rental') return sum + book.rentalPrice;
      return sum;
    }, 0);
  };

  const getCurrentCourses = useMemo(() => {
    if (!selectedProgram || !selectedYear) return [];
    return coursesData[selectedProgram.id]?.[selectedYear] || [];
  }, [selectedProgram, selectedYear]);

  const YearTile = memo(({ index, year, selectedProgram, coursesInYear, onSelect }) => {
    const yearLabels = ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Fifth Year'];
    return (
      <motion.button
        key={year}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.15 }}
        onClick={() => onSelect(year)}
        className={`${selectedProgram.bgColor} rounded-2xl shadow p-6 text-center hover:shadow-lg transform hover:scale-[1.02] transition-transform duration-150 group`}
     >
        <div className={`text-5xl font-bold bg-gradient-to-r ${selectedProgram.color} bg-clip-text text-transparent mb-3`}>{year}</div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">{yearLabels[index]}</h3>
        <p className="text-sm text-gray-600 mb-3">
          {coursesInYear.length > 0
            ? `${coursesInYear.length} ${coursesInYear.length === 1 ? 'Course' : 'Courses'} Available`
            : 'No Courses Yet (Tap to continue)'}
        </p>
        {coursesInYear.length > 0 && (
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-maroon-600">
            <span>View Courses</span>
            <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
          </div>
        )}
      </motion.button>
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-yellow-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-r from-maroon-600 via-maroon-700 to-gold-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full mb-6">
              <FiBook className="inline mr-2" />
              <span className="text-sm font-semibold">Course Materials Finder</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Find Your Course Materials
              <span className="block text-yellow-300">By Program & Year</span>
            </h1>

            <p className="text-xl text-gray-100 max-w-3xl mx-auto mb-8">
              Select your program and college year to discover all required textbooks and materials
            </p>

            {/* Breadcrumb */}
            {(selectedProgram || selectedYear) && (
              <div className="flex items-center justify-center gap-2 text-sm">
                <button 
                  onClick={handleBack}
                  className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full hover:bg-white/30 transition-all"
                >
                  <FiArrowLeft />
                  Back
                </button>
                <div className="flex items-center gap-2">
                  {selectedProgram && (
                    <>
                      <span className="px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full">
                        {selectedProgram.icon} {selectedProgram.name}
                      </span>
                      {selectedYear && (
                        <>
                          <FiChevronRight />
                          <span className="px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full">
                            Year {selectedYear}
                          </span>
                        </>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <AnimatePresence mode="wait">
            {/* Step 1: Program Selection */}
            {currentStep === 'program' && (
              <motion.div
                key="programs"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Select Your Program</h2>
                <p className="text-center text-gray-600 mb-12">Choose the program you're currently enrolled in</p>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {programs.map((program, index) => (
                    <motion.button
                      key={program.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => handleProgramSelect(program)}
                      className={`${program.bgColor} rounded-2xl shadow-lg p-8 text-left hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group`}
                    >
                      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{program.icon}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{program.name}</h3>
                      <p className="text-sm text-gray-600 mb-4">{program.description}</p>
                      <div className={`inline-flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${program.color} text-white px-4 py-2 rounded-full`}>
                        <span>{program.yearsCount} Years Program</span>
                        <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Year Selection */}
            {currentStep === 'year' && selectedProgram && (
              <motion.div
                key="years"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
                  Select College Year
                </h2>
                <p className="text-center text-gray-600 mb-12">
                  Choose your current year in {selectedProgram.name}
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                  {[...Array(selectedProgram.yearsCount)].map((_, index) => {
                    const year = index + 1;
                    const coursesInYear = coursesData[selectedProgram.id]?.[year] || [];
                    return (
                      <YearTile
                        key={year}
                        index={index}
                        year={year}
                        selectedProgram={selectedProgram}
                        coursesInYear={coursesInYear}
                        onSelect={handleYearSelect}
                      />
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 3: Courses List */}
            {currentStep === 'courses' && selectedProgram && selectedYear && (
              <motion.div
                key="courses"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
                  Year {selectedYear} Courses
                </h2>
                <p className="text-center text-gray-600 mb-12">
                  {getCurrentCourses.length > 0
                    ? `${getCurrentCourses.length} ${getCurrentCourses.length === 1 ? 'Course' : 'Courses'} available for ${selectedProgram.name} - Year ${selectedYear}`
                    : `No courses yet for ${selectedProgram.name} - Year ${selectedYear}. Check back later or contact support.`}
                </p>

                <div className="space-y-6">
                  {getCurrentCourses.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                      <p className="text-gray-700 mb-4">We don't have courses listed for this year yet.</p>
                      <Link to="/contact" className="inline-block bg-maroon-600 text-white px-6 py-3 rounded-full hover:bg-maroon-700">Contact Support</Link>
                    </div>
                  ) : getCurrentCourses.map((course, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all"
                    >
                      {/* Course Header */}
                      <div className={`bg-gradient-to-r ${selectedProgram.color} text-white p-6`}>
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <h3 className="text-2xl font-bold mb-2">
                              {course.courseCode} - {course.courseName}
                            </h3>
                            <div className="flex flex-wrap gap-4 text-sm">
                              <div className="flex items-center gap-2">
                                <FiUsers />
                                <span>{course.professor}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <FiClock />
                                <span>{course.schedule}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <FiMapPin />
                                <span>{course.room}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Required Books */}
                      <div className="p-6">
                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                          <FiBook />
                          Required Textbooks ({course.books.length})
                        </h4>
                        <div className="space-y-4">
                          {course.books.map((book, bookIndex) => (
                            <div key={bookIndex} className="border border-gray-200 rounded-xl p-4 hover:border-maroon-300 transition-all">
                              <div className="flex flex-col md:flex-row gap-4">
                                <div className="flex-1">
                                  <h5 className="font-bold text-gray-900 mb-1">{book.title}</h5>
                                  <p className="text-sm text-gray-600">by {book.author}</p>
                                </div>
                                <div className="flex md:flex-col justify-between md:justify-start gap-2 md:text-right">
                                  <div>
                                    <div className="text-xs text-gray-600">New</div>
                                    <div className="text-lg font-bold text-gray-900">₱{book.newPrice.toLocaleString()}</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-600">Used</div>
                                    <div className="text-lg font-bold text-green-600">₱{book.usedPrice.toLocaleString()}</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-600">Rent</div>
                                    <div className="text-lg font-bold text-maroon-600">₱{book.rentalPrice.toLocaleString()}</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Cost Summary */}
                        <div className="mt-6 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-6">
                          <h4 className="text-lg font-bold text-gray-900 mb-4">Total Cost Comparison</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div>
                              <div className="text-sm text-gray-600 mb-1">Buy New</div>
                              <div className="text-2xl font-bold text-gray-900">
                                ₱{calculateTotalCost(course.books, 'new').toLocaleString()}
                              </div>
                            </div>
                            <div>
                              <div className="text-sm text-gray-600 mb-1">Buy Used</div>
                              <div className="text-2xl font-bold text-green-600">
                                ₱{calculateTotalCost(course.books, 'used').toLocaleString()}
                              </div>
                              <div className="text-xs text-green-600 font-semibold">
                                Save ₱{(calculateTotalCost(course.books, 'new') - calculateTotalCost(course.books, 'used')).toLocaleString()}
                              </div>
                            </div>
                            <div>
                              <div className="text-sm text-gray-600 mb-1">Rent</div>
                              <div className="text-2xl font-bold text-maroon-600">
                                ₱{calculateTotalCost(course.books, 'rental').toLocaleString()}
                              </div>
                              <div className="text-xs text-maroon-600 font-semibold">
                                Save {Math.round((1 - calculateTotalCost(course.books, 'rental') / calculateTotalCost(course.books, 'new')) * 100)}%
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-6 flex flex-wrap gap-3">
                          <button className="flex-1 px-6 py-3 bg-gradient-to-r from-maroon-600 to-gold-600 text-white rounded-xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all">
                            Add All Books to Cart
                          </button>
                          <button className="px-6 py-3 border-2 border-maroon-600 text-maroon-600 rounded-xl font-semibold hover:bg-maroon-50 transition-all">
                            Save for Later
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-600 to-gold-600"></div>
        <div className="relative max-w-4xl mx-auto text-center text-white px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Can't Find Your Course?</h2>
            <p className="text-xl mb-8 text-gray-100">
              Contact us and we'll help you find the materials you need
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-maroon-600 rounded-xl font-semibold hover:bg-gray-100 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Contact Support
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CourseMaterialsPage;
