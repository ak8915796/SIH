const JOB_KEY = 'jobs';
const SAVED_KEY = 'savedJobs';
const APPLICATIONS_KEY = 'applications';
const USERS_KEY = 'users';
const SKILLS_KEY = 'skills';
const COURSES_KEY = 'courses';

const DEFAULT_JOBS = [
  { id: '1', title: 'Java Developer', company: 'Infosys', location: 'Bengaluru', salary: '₹6 LPA', type: 'Full-time', category: 'IT & Engineering', degree: 'B.Tech / BCA', description: 'Develop and maintain Java-based enterprise applications and REST APIs.' },
  { id: '2', title: 'Frontend Developer', company: 'TCS', location: 'Pune', salary: '₹5 LPA', type: 'Full-time', category: 'IT & Engineering', degree: 'B.Tech / BCA', description: 'Build responsive, accessible web interfaces with HTML, CSS and JavaScript.' },
  { id: '3', title: 'Python Developer', company: 'Wipro', location: 'Bengaluru', salary: '₹7 LPA', type: 'Full-time', category: 'IT & Engineering', degree: 'B.Tech / BCA', description: 'Develop backend APIs and automation scripts with Python and Django.' },
  { id: '4', title: 'AI Engineer', company: 'Microsoft', location: 'Hyderabad', salary: '₹18 LPA', type: 'Full-time', category: 'IT & Engineering', degree: 'B.Tech', description: 'Build AI-powered solutions using machine learning and Azure services.' },
  { id: '5', title: 'Civil Site Engineer', company: 'L&T Construction', location: 'Mumbai', salary: '₹7 LPA', type: 'Full-time', category: 'IT & Engineering', degree: 'B.Tech Civil', description: 'Manage on-site civil construction activities, quality and safety.' },
  { id: '6', title: 'Mechanical Design Engineer', company: 'Tata Motors', location: 'Pune', salary: '₹6.5 LPA', type: 'Full-time', category: 'IT & Engineering', degree: 'B.Tech Mech', description: 'Design mechanical components using CAD software and perform analysis.' },
  { id: '7', title: 'Software Tester', company: 'Cognizant', location: 'Chennai', salary: '₹4.5 LPA', type: 'Full-time', category: 'IT & Engineering', degree: 'B.Tech / BCA', description: 'Write and execute test cases, report bugs and ensure quality delivery.' },
  { id: '8', title: 'Data Analyst', company: 'Deloitte', location: 'Gurugram', salary: '₹8 LPA', type: 'Full-time', category: 'IT & Engineering', degree: 'B.Tech / BCA', description: 'Analyze business data, build dashboards and generate insights.' },
  { id: '9', title: 'Accounts Executive', company: 'KPMG', location: 'Mumbai', salary: '₹5 LPA', type: 'Full-time', category: 'Finance & Commerce', degree: 'B.Com', description: 'Manage accounts payable, bookkeeping and financial reconciliations.' },
  { id: '10', title: 'Financial Analyst', company: 'Morgan Stanley', location: 'Mumbai', salary: '₹9 LPA', type: 'Full-time', category: 'Finance & Commerce', degree: 'B.Com / BBA', description: 'Prepare financial models, forecasts and investment analysis.' },
  { id: '11', title: 'Tax Consultant', company: 'EY', location: 'Delhi', salary: '₹6 LPA', type: 'Full-time', category: 'Finance & Commerce', degree: 'B.Com', description: 'Advise clients on tax planning, GST and compliance.' },
  { id: '12', title: 'Audit Associate', company: 'PwC', location: 'Kolkata', salary: '₹5.5 LPA', type: 'Full-time', category: 'Finance & Commerce', degree: 'B.Com', description: 'Assist in statutory audits, internal controls and reporting.' },
  { id: '13', title: 'Bank PO', company: 'State Bank of India', location: 'All India', salary: '₹8 LPA', type: 'Government', category: 'Government Jobs', degree: 'Any Graduate', description: 'Officer level public sector banking job with probationary officer training.' },
  { id: '14', title: 'Business Development Executive', company: 'Flipkart', location: 'Bengaluru', salary: '₹5 LPA', type: 'Full-time', category: 'Management', degree: 'BBA', description: 'Identify new business opportunities and build client relationships.' },
  { id: '15', title: 'Marketing Executive', company: 'Hindustan Unilever', location: 'Mumbai', salary: '₹7 LPA', type: 'Full-time', category: 'Management', degree: 'BBA', description: 'Plan and execute marketing campaigns and brand promotions.' },
  { id: '16', title: 'HR Executive', company: 'Infosys', location: 'Mysuru', salary: '₹5 LPA', type: 'Full-time', category: 'Management', degree: 'BBA', description: 'Handle recruitment, onboarding and employee engagement.' },
  { id: '17', title: 'Operations Manager', company: 'Amazon', location: 'Hyderabad', salary: '₹10 LPA', type: 'Full-time', category: 'Management', degree: 'BBA / MBA', description: 'Oversee daily operations, logistics and process improvement.' },
  { id: '18', title: 'Content Writer', company: 'Times of India', location: 'Mumbai', salary: '₹4 LPA', type: 'Full-time', category: 'Media & Journalism', degree: 'Journalism', description: 'Write engaging articles, blogs and web content for digital platforms.' },
  { id: '19', title: 'News Reporter', company: 'NDTV', location: 'Delhi', salary: '₹5 LPA', type: 'Full-time', category: 'Media & Journalism', degree: 'Journalism', description: 'Report on current events, conduct interviews and file stories.' },
  { id: '20', title: 'Sub-Editor', company: 'The Hindu', location: 'Chennai', salary: '₹4.5 LPA', type: 'Full-time', category: 'Media & Journalism', degree: 'Journalism', description: 'Edit and proofread news copy before publication.' },
  { id: '21', title: 'Event Coordinator', company: 'Wizcraft', location: 'Mumbai', salary: '₹4 LPA', type: 'Full-time', category: 'Event Management', degree: 'Event Management', description: 'Coordinate event logistics, schedules and vendor communication.' },
  { id: '22', title: 'Event Planner', company: 'Tamaraal', location: 'Delhi', salary: '₹5.5 LPA', type: 'Full-time', category: 'Event Management', degree: 'Event Management', description: 'Manage event logistics, vendors, budgets and timelines.' },
  { id: '23', title: 'Wedding Planner', company: 'ShaadiMubarak Events', location: 'Jaipur', salary: '₹6 LPA', type: 'Full-time', category: 'Event Management', degree: 'Event Management', description: 'Design and deliver memorable wedding experiences for clients.' },
  { id: '24', title: 'AFCAT - Flying Officer', company: 'Indian Air Force', location: 'All India', salary: '₹15 LPA', type: 'Government', category: 'Government Jobs', degree: 'Any Graduate', description: 'Join the Indian Air Force as a Flying Officer through AFCAT exam.' },
  { id: '25', title: 'CDS - Officer', company: 'Indian Army', location: 'All India', salary: '₹14 LPA', type: 'Government', category: 'Government Jobs', degree: 'Any Graduate', description: 'Combined Defence Services examination for Army, Navy and Air Force.' },
  { id: '26', title: 'UPSC IAS Officer', company: 'Government of India', location: 'All India', salary: '₹13 LPA', type: 'Government', category: 'Government Jobs', degree: 'Any Graduate', description: 'Civil Services Examination for IAS, IPS, IFS and other central services.' },
  { id: '27', title: 'BPSC Civil Judge', company: 'Bihar Government', location: 'Bihar', salary: '₹11 LPA', type: 'Government', category: 'Government Jobs', degree: 'LLB', description: 'Bihar Public Service Commission judiciary and civil services recruitment.' },
  { id: '28', title: 'SSC CGL - Inspector', company: 'Staff Selection Commission', location: 'All India', salary: '₹7 LPA', type: 'Government', category: 'Government Jobs', degree: 'Any Graduate', description: 'Combined Graduate Level exam for central government posts.' },
  { id: '29', title: 'Railway Group D', company: 'Indian Railways', location: 'All India', salary: '₹5 LPA', type: 'Government', category: 'Government Jobs', degree: '10th Pass', description: 'Various level-1 posts across Indian Railways zones.' },
  { id: '30', title: 'IBPS Clerk', company: 'IBPS', location: 'All India', salary: '₹4 LPA', type: 'Government', category: 'Government Jobs', degree: 'Any Graduate', description: 'Clerical cadre recruitment for public sector banks.' },
  { id: '31', title: 'SBI SO', company: 'State Bank of India', location: 'All India', salary: '₹9 LPA', type: 'Government', category: 'Government Jobs', degree: 'B.Tech / Graduate', description: 'Specialist Officer recruitment in IT, Marketing and Finance domains.' },
  { id: '32', title: 'NDA - National Defence Academy', company: 'Indian Armed Forces', location: 'All India', salary: '₹12 LPA', type: 'Government', category: 'Government Jobs', degree: '12th Pass', description: 'Join the Army, Navy or Air Force through NDA exam.' },
  { id: '33', title: 'UPSC EPFO - EO/AO', company: 'Government of India', location: 'All India', salary: '₹8 LPA', type: 'Government', category: 'Government Jobs', degree: 'Any Graduate', description: 'Enforcement Officer / Accounts Officer in Employees Provident Fund Organisation.' },
  { id: '34', title: 'Staff Nurse', company: 'Apollo Hospitals', location: 'Delhi', salary: '₹3.5 LPA', type: 'Full-time', category: 'Healthcare', degree: 'GNM / B.Sc Nursing', description: 'Provide patient care, administer medication and assist doctors in hospitals.' },
  { id: '35', title: 'Pharmacist', company: 'MedPlus', location: 'Hyderabad', salary: '₹3 LPA', type: 'Full-time', category: 'Healthcare', degree: 'B.Pharm', description: 'Dispense medicines, manage inventory and provide medication guidance to customers.' },
  { id: '36', title: 'Lab Technician', company: 'Thyrocare', location: 'Mumbai', salary: '₹2.8 LPA', type: 'Full-time', category: 'Healthcare', degree: 'DMLT / B.Sc', description: 'Collect samples and perform diagnostic laboratory tests in a clinical lab.' },
  { id: '37', title: 'Home Caregiver', company: 'Portea Medical', location: 'Bengaluru', salary: '₹2.5 LPA', type: 'Full-time', category: 'Healthcare', degree: '12th Pass', description: 'Provide daily care and support to elderly and patients at home.' },
  { id: '38', title: 'Physiotherapist', company: 'Fortis Healthcare', location: 'Delhi', salary: '₹4.5 LPA', type: 'Full-time', category: 'Healthcare', degree: 'BPT', description: 'Help patients recover mobility through physical therapy and rehabilitation.' },
  { id: '39', title: 'Primary School Teacher', company: 'DPS Group', location: 'Delhi', salary: '₹3.5 LPA', type: 'Full-time', category: 'Education & Teaching', degree: 'B.Ed', description: 'Teach core subjects and guide primary students with foundational learning.' },
  { id: '40', title: 'Math Tutor', company: 'BYJU\'S', location: 'Remote', salary: '₹4 LPA', type: 'Part-time', category: 'Education & Teaching', degree: 'Graduate', description: 'Deliver online mathematics tuition and help students prepare for competitive exams.' },
  { id: '41', title: 'Vocational Trainer', company: 'Skill India', location: 'Jaipur', salary: '₹3.5 LPA', type: 'Full-time', category: 'Education & Teaching', degree: 'ITI / Diploma', description: 'Train students in vocational skills like welding, tailoring and electronics.' },
  { id: '42', title: 'Pre-School Teacher', company: 'Kidzee', location: 'Pune', salary: '₹2.5 LPA', type: 'Full-time', category: 'Education & Teaching', degree: 'NTT / Diploma', description: 'Teach early childhood education with play-based learning methods.' },
  { id: '43', title: 'Sales Associate', company: 'Reliance Retail', location: 'Mumbai', salary: '₹2.5 LPA', type: 'Full-time', category: 'Retail & Sales', degree: 'Graduate', description: 'Assist customers, handle billing and manage store merchandise.' },
  { id: '44', title: 'Store Manager', company: 'DMart', location: 'Ahmedabad', salary: '₹5 LPA', type: 'Full-time', category: 'Retail & Sales', degree: 'Graduate', description: 'Oversee store operations, staff and inventory management.' },
  { id: '45', title: 'Field Sales Executive', company: 'HDFC Bank', location: 'Delhi', salary: '₹3.5 LPA', type: 'Full-time', category: 'Retail & Sales', degree: 'Graduate', description: 'Acquire new customers and sell banking products in the field.' },
  { id: '46', title: 'Hotel Front Desk', company: 'Taj Hotels', location: 'Mumbai', salary: '₹3 LPA', type: 'Full-time', category: 'Hospitality & Food', degree: 'Hotel Management', description: 'Handle guest check-in, reservations and front office operations.' },
  { id: '47', title: 'Commis Chef', company: 'ITC Hotels', location: 'Kolkata', salary: '₹3 LPA', type: 'Full-time', category: 'Hospitality & Food', degree: 'Culinary Diploma', description: 'Assist in food preparation and kitchen operations in a hotel restaurant.' },
  { id: '48', title: 'Restaurant Waiter', company: 'Café Coffee Day', location: 'Pune', salary: '₹2 LPA', type: 'Full-time', category: 'Hospitality & Food', degree: '10th Pass', description: 'Serve food and beverages and ensure excellent customer service.' },
  { id: '49', title: 'Housekeeping Staff', company: 'Oyo Rooms', location: 'Gurugram', salary: '₹1.8 LPA', type: 'Full-time', category: 'Hospitality & Food', degree: '10th Pass', description: 'Maintain cleanliness and hygiene in hotel rooms and public areas.' },
  { id: '50', title: 'Heavy Vehicle Driver', company: 'VRL Logistics', location: 'Bengaluru', salary: '₹4 LPA', type: 'Full-time', category: 'Transport & Driving', degree: '10th Pass', description: 'Drive heavy commercial vehicles for goods transportation across routes.' },
  { id: '51', title: 'Delivery Partner', company: 'Zomato', location: 'All India', salary: '₹2.5 LPA', type: 'Part-time', category: 'Transport & Driving', degree: '10th Pass', description: 'Deliver food orders to customers within the city using a bike.' },
  { id: '52', title: 'Logistics Coordinator', company: 'BlueDart', location: 'Chennai', salary: '₹3 LPA', type: 'Full-time', category: 'Transport & Driving', degree: 'Graduate', description: 'Plan and coordinate shipments and manage delivery schedules.' },
  { id: '53', title: 'Cab Driver', company: 'Ola', location: 'All India', salary: '₹3 LPA', type: 'Full-time', category: 'Transport & Driving', degree: '10th Pass', description: 'Drive passengers safely using a company-provided cab and app.' },
  { id: '54', title: 'Electrician', company: 'Siemens', location: 'Mumbai', salary: '₹3.5 LPA', type: 'Full-time', category: 'Skilled Workers', degree: 'ITI Electrician', description: 'Install, maintain and repair electrical systems in buildings and industries.' },
  { id: '55', title: 'Plumber', company: 'Jal Seva', location: 'Delhi', salary: '₹2.8 LPA', type: 'Full-time', category: 'Skilled Workers', degree: 'ITI Plumber', description: 'Install and repair water pipes, fixtures and drainage systems.' },
  { id: '56', title: 'Mason', company: 'Shapoorji Pallonji', location: 'Pune', salary: '₹3 LPA', type: 'Full-time', category: 'Skilled Workers', degree: '8th Pass', description: 'Build and repair structures using bricks, concrete and mortar.' },
  { id: '57', title: 'AC Technician', company: 'Voltas', location: 'Hyderabad', salary: '₹3 LPA', type: 'Full-time', category: 'Skilled Workers', degree: 'ITI / Diploma', description: 'Install, service and repair air conditioning units.' },
  { id: '58', title: 'Welder', company: 'Tata Steel', location: 'Jamshedpur', salary: '₹3.2 LPA', type: 'Full-time', category: 'Skilled Workers', degree: 'ITI Welding', description: 'Join metal parts using various welding techniques in fabrication work.' },
  { id: '59', title: 'Carpenter', company: 'Urban Company', location: 'Bengaluru', salary: '₹3 LPA', type: 'Full-time', category: 'Skilled Workers', degree: 'ITI Carpenter', description: 'Build and repair wooden structures, furniture and fixtures.' },
  { id: '60', title: 'Security Guard', company: 'G4S', location: 'Mumbai', salary: '₹2 LPA', type: 'Full-time', category: 'Security', degree: '10th Pass', description: 'Protect premises, monitor access and ensure safety of people and property.' },
  { id: '61', title: 'CCTV Operator', company: 'SIS Security', location: 'Mumbai', salary: '₹2.2 LPA', type: 'Full-time', category: 'Security', degree: '12th Pass', description: 'Monitor surveillance cameras and report suspicious activity.' },
  { id: '62', title: 'Hair Stylist', company: 'Lakme Salon', location: 'Mumbai', salary: '₹3 LPA', type: 'Full-time', category: 'Beauty & Wellness', degree: 'Beauty Diploma', description: 'Provide haircuts, styling and beauty treatments to salon clients.' },
  { id: '63', title: 'Fitness Trainer', company: 'Cult.fit', location: 'Bengaluru', salary: '₹3.5 LPA', type: 'Full-time', category: 'Beauty & Wellness', degree: 'Certified Trainer', description: 'Lead group fitness classes and design workout plans for members.' },
  { id: '64', title: 'Spa Therapist', company: 'O2 Spa', location: 'Mumbai', salary: '₹2.8 LPA', type: 'Full-time', category: 'Beauty & Wellness', degree: 'Spa Diploma', description: 'Provide massage and wellness therapy services to spa clients.' },
  { id: '65', title: 'Farm Supervisor', company: 'Agro Tech Foods', location: 'Punjab', salary: '₹3.5 LPA', type: 'Full-time', category: 'Agriculture', degree: 'Agriculture Diploma', description: 'Supervise farm operations, crop planning and field staff management.' },
  { id: '66', title: 'Agri-Tech Operator', company: 'DeHaat', location: 'Bihar', salary: '₹2.8 LPA', type: 'Full-time', category: 'Agriculture', degree: '12th Pass', description: 'Use technology to support farmers with inputs, advisories and market access.' },
  { id: '67', title: 'Junior Advocate', company: 'Legal Chambers', location: 'Delhi', salary: '₹4.5 LPA', type: 'Full-time', category: 'Legal', degree: 'LLB', description: 'Assist senior advocates with court appearances, drafting and legal research.' },
  { id: '68', title: 'Paralegal', company: 'LegalDesk', location: 'Bengaluru', salary: '₹3.5 LPA', type: 'Full-time', category: 'Legal', degree: 'LLB / Diploma', description: 'Support legal teams with documentation, research and case preparation.' },
  { id: '69', title: 'Research Assistant', company: 'IISc', location: 'Bengaluru', salary: '₹4 LPA', type: 'Full-time', category: 'Science & Research', degree: 'M.Sc', description: 'Support scientific research projects and laboratory experiments.' },
  { id: '70', title: 'Quality Analyst - Lab', company: 'Dr. Reddy\'s Labs', location: 'Hyderabad', salary: '₹4.5 LPA', type: 'Full-time', category: 'Science & Research', degree: 'B.Sc / M.Sc', description: 'Conduct quality testing and analysis of pharmaceutical samples.' },
  { id: '71', title: 'Sports Coach', company: 'Sports Authority of India', location: 'Delhi', salary: '₹4 LPA', type: 'Full-time', category: 'Sports & Fitness', degree: 'B.P.Ed', description: 'Train and coach athletes in sports technique and physical fitness.' },
  { id: '72', title: 'Yoga Instructor', company: 'Art of Living', location: 'Bengaluru', salary: '₹3 LPA', type: 'Full-time', category: 'Sports & Fitness', degree: 'Yoga Certification', description: 'Lead yoga sessions and teach wellness practices to groups.' }
];

const DEFAULT_SKILLS = [
  { name: 'Python', level: 'In Demand', icon: '🐍', category: 'Programming' },
  { name: 'JavaScript', level: 'In Demand', icon: '⚡', category: 'Programming' },
  { name: 'Data Analysis', level: 'In Demand', icon: '📊', category: 'Data' },
  { name: 'Machine Learning', level: 'High Growth', icon: '🤖', category: 'AI' },
  { name: 'Digital Marketing', level: 'In Demand', icon: '📢', category: 'Marketing' },
  { name: 'Communication', level: 'Essential', icon: '🗣️', category: 'Soft Skills' },
  { name: 'Excel & Spreadsheets', level: 'Essential', icon: '📈', category: 'Data' },
  { name: 'UI/UX Design', level: 'High Growth', icon: '🎨', category: 'Design' },
  { name: 'Cloud Computing', level: 'High Growth', icon: '☁️', category: 'IT' },
  { name: 'Leadership', level: 'Essential', icon: '🚀', category: 'Soft Skills' },
  { name: 'SQL / Databases', level: 'In Demand', icon: '🗄️', category: 'Data' },
  { name: 'Public Speaking', level: 'Essential', icon: '🎤', category: 'Soft Skills' }
];

const DEFAULT_COURSES = [
  { id: 'c1', title: 'B.Tech - Computer Science', field: 'Engineering', level: '4-Year Degree', duration: '4 Years', type: 'Degree', modules: ['Data Structures', 'Operating Systems', 'DBMS', 'Software Engineering'], skillsGain: ['Programming', 'System Design', 'Problem Solving'], desc: 'Learn core computer science and engineering fundamentals to build a career in IT, software and embedded systems.' },
  { id: 'c2', title: 'B.Tech - Mechanical Engineering', field: 'Engineering', level: '4-Year Degree', duration: '4 Years', type: 'Degree', modules: ['Thermodynamics', 'Fluid Mechanics', 'CAD/CAM', 'Machine Design'], skillsGain: ['Mechanical Design', 'CAD', 'Analytical Thinking'], desc: 'Master mechanics, design and manufacturing to work in automotive, aerospace and heavy industries.' },
  { id: 'c3', title: 'BCA - Bachelor of Computer Applications', field: 'Computer Science', level: '3-Year Degree', duration: '3 Years', type: 'Degree', modules: ['Web Development', 'Java', 'Networking', 'Data Analytics'], skillsGain: ['Programming', 'Web Development', 'Database'], desc: 'A practical computer applications degree focused on software development, web and databases.' },
  { id: 'c4', title: 'BBA - Bachelor of Business Administration', field: 'Management', level: '3-Year Degree', duration: '3 Years', type: 'Degree', modules: ['Marketing', 'Finance', 'HR Management', 'Entrepreneurship'], skillsGain: ['Leadership', 'Marketing', 'Business Strategy'], desc: 'Build strong business and management skills for corporate, startups and entrepreneurship.' },
  { id: 'c5', title: 'B.Com - Bachelor of Commerce', field: 'Commerce', level: '3-Year Degree', duration: '3 Years', type: 'Degree', modules: ['Accounting', 'Taxation', 'Corporate Law', 'Economics'], skillsGain: ['Accounting', 'Finance', 'Tax Planning'], desc: 'A comprehensive commerce degree covering accounting, finance, taxation and business law.' },
  { id: 'c6', title: 'Journalism & Mass Communication', field: 'Media', level: '3-Year Degree', duration: '3 Years', type: 'Degree', modules: ['Reporting', 'Editing', 'Media Law', 'Broadcast Journalism'], skillsGain: ['Writing', 'Communication', 'News Reporting'], desc: 'Learn reporting, editing and digital media to become a journalist, editor or media professional.' },
  { id: 'c7', title: 'Event Management', field: 'Hospitality', level: 'Certificate / Diploma', duration: '6-12 Months', type: 'Certificate', modules: ['Event Planning', 'Budgeting', 'Vendor Management', 'Marketing'], skillsGain: ['Planning', 'Coordination', 'Client Handling'], desc: 'Master the art of planning and executing weddings, corporate events, concerts and exhibitions.' }
];

function getJobs() {
  const stored = JSON.parse(localStorage.getItem(JOB_KEY) || 'null');
  const jobs = stored ? stored : DEFAULT_JOBS.slice();
  return jobs.map((j, i) => ({ ...j, id: j.id !== undefined ? String(j.id) : 'job-' + (i + 1) }));
}
function saveJobs(jobs) {
  localStorage.setItem(JOB_KEY, JSON.stringify(jobs));
}

function getSavedJobs() {
  return JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
}
function saveSavedJobs(list) {
  localStorage.setItem(SAVED_KEY, JSON.stringify(list));
}

function getApplications() {
  return JSON.parse(localStorage.getItem(APPLICATIONS_KEY) || '[]');
}
function saveApplications(list) {
  localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(list));
}

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSkills() {
  const stored = JSON.parse(localStorage.getItem(SKILLS_KEY) || 'null');
  return stored ? stored : DEFAULT_SKILLS.slice();
}
function saveSkills(skills) {
  localStorage.setItem(SKILLS_KEY, JSON.stringify(skills));
}

function getCourses() {
  const stored = JSON.parse(localStorage.getItem(COURSES_KEY) || 'null');
  return stored ? stored : DEFAULT_COURSES.slice();
}
function saveCourses(courses) {
  localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
  } catch (e) {
    return null;
  }
}
function isLoggedIn() {
  return localStorage.getItem('loggedIn') === 'true';
}

(function seedAdmin() {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || 'null');
  if (!users) {
    saveUsers([
      {
        name: 'Admin',
        email: 'admin@udyog.com',
        password: 'admin123',
        role: 'admin',
        created: new Date().toISOString()
      }
    ]);
  }
})();
