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
  if (window.DB) window.DB.syncCollection('jobs');
}

function getSavedJobs() {
  return JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
}
function saveSavedJobs(list) {
  localStorage.setItem(SAVED_KEY, JSON.stringify(list));
  if (window.DB) window.DB.syncCollection('savedJobs');
}

function getApplications() {
  return JSON.parse(localStorage.getItem(APPLICATIONS_KEY) || '[]');
}
function saveApplications(list) {
  localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(list));
  if (window.DB) window.DB.syncCollection('applications');
}

/* ============================================================
   Rejection messaging helpers
   ============================================================ */
const REJECTION_REASONS = [
  {
    id: 'missing-degree',
    label: 'Missing required degree / qualification',
    reason: 'Your educational qualification does not match the minimum requirement for this role.',
    suggestions: 'Consider enrolling in the required degree or qualification program, or applying to roles that match your current education level.',
    missing: 'The job requires a ' + 'specific degree' + ' (e.g. B.Tech, B.Com, LLB) that your application did not reflect.'
  },
  {
    id: 'missing-skills',
    label: 'Lack of required skills / experience',
    reason: 'Your application does not demonstrate the core skills and experience required for this position.',
    suggestions: 'Upskill in the required areas using our Learn section, and highlight relevant hands-on projects or certifications on your profile.',
    missing: 'The role demands certain technical or soft skills (see the job description) that were not evident in your resume or profile.'
  },
  {
    id: 'experience',
    label: 'Insufficient / no relevant experience',
    reason: 'We require candidates with relevant work experience for this role.',
    suggestions: 'Start with internships, freelance projects, or entry-level roles to build relevant experience, then reapply.',
    missing: 'The minimum years of relevant experience was not met at the time of your application.'
  },
  {
    id: 'competition',
    label: 'High competition / stronger candidates',
    reason: 'We received a large number of highly qualified applications and have selected candidates whose profiles more closely match the role.',
    suggestions: 'Strengthen your profile with additional certifications, projects and measurable achievements to stand out in future rounds.',
    missing: 'Compared to other applicants, your application met the basic criteria but did not rank among the top candidates this time.'
  },
  {
    id: 'location',
    label: 'Location / availability mismatch',
    reason: 'Your location or availability does not align with the role requirements (on-site / relocation / shift).',
    suggestions: 'Update your availability and relocation preferences on your profile, and target roles that match your current location.',
    missing: 'The role requires a specific work location or availability that you did not indicate.'
  },
  {
    id: 'other',
    label: 'Other reason (custom)',
    reason: '',
    suggestions: '',
    missing: ''
  }
];

function getRejectionReasonById(id) {
  return REJECTION_REASONS.find(function (r) { return r.id === id; });
}

/*
 * Reject an application. Updates the application record with:
 *   - status: 'Rejected'
 *   - rejection: { reason, suggestions, missing, note, date, by }
 */
function rejectApplication(applicationId, rejection) {
  const apps = getApplications();
  const app = apps.find(function (a) { return String(a.id) === String(applicationId); });
  if (!app) return false;
  app.status = 'Rejected';
  app.rejection = {
    reason: rejection.reason || '',
    suggestions: rejection.suggestions || '',
    missing: rejection.missing || '',
    note: rejection.note || '',
    date: new Date().toISOString(),
    by: rejection.by || 'Employer'
  };
  saveApplications(apps);
  return true;
}

/* Mark an application's rejection as "seen" by the candidate (clears new popup flag). */
function markRejectionSeen(applicationId) {
  const apps = getApplications();
  const app = apps.find(function (a) { return String(a.id) === String(applicationId); });
  if (!app) return;
  if (app.rejection) app.rejection.seen = true;
  saveApplications(apps);
}

/* Returns applications that have an unseen rejection (for in-app notification). */
function getUnseenRejections() {
  return getApplications().filter(function (a) {
    return a.status === 'Rejected' && a.rejection && !a.rejection.seen;
  });
}

/* Shared: autofill the rejection modal textareas based on the selected reason. */
function updateRejectPreview() {
  const reasonSel = document.getElementById('rejectReason');
  if (!reasonSel) return;
  const preset = getRejectionReasonById(reasonSel.value);
  const reasonEl = document.getElementById('rejReason');
  const suggEl = document.getElementById('rejSuggestions');
  const missEl = document.getElementById('rejMissing');
  if (preset) {
    if (reasonEl) reasonEl.value = preset.reason;
    if (suggEl) suggEl.value = preset.suggestions;
    if (missEl) missEl.value = preset.missing;
  }
}

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  if (window.DB) window.DB.syncCollection('users');
}

function getSkills() {
  const stored = JSON.parse(localStorage.getItem(SKILLS_KEY) || 'null');
  return stored ? stored : DEFAULT_SKILLS.slice();
}
function saveSkills(skills) {
  localStorage.setItem(SKILLS_KEY, JSON.stringify(skills));
  if (window.DB) window.DB.syncCollection('skills');
}

function getCourses() {
  const stored = JSON.parse(localStorage.getItem(COURSES_KEY) || 'null');
  return stored ? stored : DEFAULT_COURSES.slice();
}
function saveCourses(courses) {
  localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
  if (window.DB) window.DB.syncCollection('courses');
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

/* ============================================================
   Application helpers (smart apply flow)
   ============================================================ */
function getUserProfile() {
  const profile = JSON.parse(localStorage.getItem('profile') || '{}');
  const user = getCurrentUser() || {};
  const source = Object.keys(profile).length ? profile : user;
  return {
    name: profile.name || user.name || '',
    email: profile.email || user.email || '',
    mobile: profile.mobile || user.mobile || '',
    state: profile.state || user.state || '',
    country: profile.country || user.country || 'India',
    city: profile.city || user.city || '',
    dob: profile.dob || user.dob || '',
    gender: profile.gender || user.gender || '',
    aadhaar: profile.aadhaar || user.aadhaar || '',
    photo: profile.photo || user.photo || '',
    resume: profile.resume || user.resume || '',
    skills: profile.skills || user.skills || '',
    education: profile.education || null,
    work: profile.work || null,
    source: source
  };
}

/* Compute profile completion percentage based on key sections. */
function getProfileCompletion() {
  const p = getUserProfile();
  const checks = [
    !!p.name, !!p.email, !!p.mobile, !!p.city, !!p.state,
    !!p.skills, !!p.resume,
    !!(p.education && p.education.qualification),
    !!(p.work && p.work.company)
  ];
  const done = checks.filter(function (c) { return c; }).length;
  return Math.round((done / checks.length) * 100);
}

function getApplicationDrafts() {
  return JSON.parse(localStorage.getItem('applicationDrafts') || '[]');
}
function saveApplicationDrafts(list) {
  localStorage.setItem('applicationDrafts', JSON.stringify(list));
  if (window.DB) window.DB.syncCollection('applicationDrafts');
}

function generateApplicationId() {
  var prefix = 'UDS';
  var rand = Math.floor(100000 + Math.random() * 900000).toString();
  return prefix + '-' + rand;
}

/* Build a full application record from the apply form. */
function buildApplicationRecord(form, job, user) {
  return {
    id: 'app-' + Date.now(),
    jobId: String(job.id),
    applicationId: form.applicationId || generateApplicationId(),
    title: job.title,
    company: job.company,
    applicant: user.name || 'Unknown',
    applicantEmail: user.email || '',
    date: new Date().toLocaleDateString(),
    status: form.status || 'Submitted',
    personal: {
      name: form.name, mobile: form.mobile, email: form.email, location: form.location
    },
    jobSpecific: {
      interest: form.interest, skills: form.skills, experience: form.experience,
      notice: form.notice, expectedSalary: form.expectedSalary, interviewLang: form.interviewLang
    },
    education: {
      qualification: form.qualification, college: form.college, graduationYear: form.graduationYear
    },
    work: {
      company: form.workCompany, role: form.workRole, duration: form.workDuration,
      responsibilities: form.workResponsibilities
    },
    documents: {
      resume: form.resume, coverLetter: form.coverLetter, portfolio: form.portfolio, certificates: form.certificates
    },
    eligibility: {
      legallyEligible: form.legallyEligible, relocate: form.relocate,
      requiredExperience: form.requiredExperience, shiftWork: form.shiftWork, certifications: form.certifications
    },
    additionalAnswers: form.additionalAnswers || {},
    declaration: {
      accurate: form.declAccurate, agreeContact: form.declAgreeContact
    }
  };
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
        verified: true,
        created: new Date().toISOString()
      }
    ]);
  }
})();

/* ============================================================
   Security & Notification helpers (client-side simulation)
   ============================================================ */

/* Generate a numeric OTP of given length (default 6). */
function generateOTP(length) {
  length = length || 6;
  let otp = '';
  for (let i = 0; i < length; i++) otp += Math.floor(Math.random() * 10);
  return otp;
}

/* Store a pending OTP for an email with expiry (default 10 min). */
function storeOTP(email, purpose) {
  const otp = generateOTP(6);
  const otps = JSON.parse(localStorage.getItem('pendingOTPs') || '{}');
  otps[email] = {
    otp: otp,
    purpose: purpose || 'general',
    expires: Date.now() + 10 * 60 * 1000,
    used: false
  };
  localStorage.setItem('pendingOTPs', JSON.stringify(otps));
  return otp;
}

/* Verify a submitted OTP against the stored one. */
function verifyOTP(email, submitted, purpose) {
  const otps = JSON.parse(localStorage.getItem('pendingOTPs') || '{}');
  const rec = otps[email];
  if (!rec) return { ok: false, msg: 'No OTP requested for this email.' };
  if (rec.used) return { ok: false, msg: 'This OTP has already been used.' };
  if (Date.now() > rec.expires) {
    delete otps[email];
    localStorage.setItem('pendingOTPs', JSON.stringify(otps));
    return { ok: false, msg: 'OTP has expired. Please request a new one.' };
  }
  if (String(rec.otp) !== String(submitted)) return { ok: false, msg: 'Incorrect OTP. Please try again.' };
  if (purpose && rec.purpose !== purpose) return { ok: false, msg: 'OTP purpose mismatch.' };
  rec.used = true;
  otps[email] = rec;
  localStorage.setItem('pendingOTPs', JSON.stringify(otps));
  return { ok: true, msg: 'OTP verified.' };
}

/* Simulate sending an OTP (email/SMS). Returns the OTP for the demo alert. */
function sendOTP(email, purpose) {
  const otp = storeOTP(email, purpose);
  // In a real app this would send email/SMS via a backend. Here we simulate.
  console.log('Simulated ' + (purpose || '') + ' OTP to ' + email + ': ' + otp);
  logToConsole('📧 Simulated message to ' + email + ': Your OTP is ' + otp);
  return otp;
}

/* In-app notification helpers */
function getNotifications() {
  return JSON.parse(localStorage.getItem('notifications') || '[]');
}
function saveNotifications(list) {
  localStorage.setItem('notifications', JSON.stringify(list));
  if (window.DB) window.DB.syncCollection('notifications');
}
function addNotification(email, title, body, type) {
  const list = getNotifications();
  list.unshift({
    id: 'notif-' + Date.now(),
    email: email,
    title: title || 'Notification',
    body: body || '',
    type: type || 'info',
    read: false,
    time: new Date().toISOString()
  });
  saveNotifications(list);
}
function getUnreadNotifications(email) {
  return getNotifications().filter(function (n) {
    if (email) return n.email === email && !n.read;
    return !n.read;
  });
}
function markNotificationsRead(email) {
  const list = getNotifications();
  list.forEach(function (n) {
    if (!email || n.email === email) n.read = true;
  });
  saveNotifications(list);
}

/* Session management: track active sessions per user (device login tokens). */
function getSessions(email) {
  const all = JSON.parse(localStorage.getItem('userSessions') || '{}');
  if (!email) return all;
  return all[email] || [];
}
function addSession(email, device) {
  const all = JSON.parse(localStorage.getItem('userSessions') || '{}');
  if (!all[email]) all[email] = [];
  all[email].push({
    token: 'sess-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8),
    device: device || 'Current Browser',
    added: new Date().toISOString()
  });
  localStorage.setItem('userSessions', JSON.stringify(all));
}
function logoutAllSessions(email) {
  const all = JSON.parse(localStorage.getItem('userSessions') || '{}');
  if (email) all[email] = [];
  localStorage.setItem('userSessions', JSON.stringify(all));
}

/* Report / feedback / support helpers */
function getReports() {
  return JSON.parse(localStorage.getItem('jobReports') || '[]');
}
function saveReports(list) {
  localStorage.setItem('jobReports', JSON.stringify(list));
  if (window.DB) window.DB.syncCollection('jobReports');
}
function reportJob(jobId, reason, detail) {
  const list = getReports();
  const job = (getJobs() || []).find(function (j) { return String(j.id) === String(jobId); });
  list.push({
    id: 'rep-' + Date.now(),
    jobId: jobId,
    jobTitle: job ? job.title : jobId,
    company: job ? job.company : '',
    reason: reason || 'Other',
    detail: detail || '',
    status: 'Open',
    by: (getCurrentUser() && getCurrentUser().email) || 'Anonymous',
    time: new Date().toISOString()
  });
  saveReports(list);
  return true;
}
function getFeedback() {
  return JSON.parse(localStorage.getItem('userFeedback') || '[]');
}
function saveFeedback(list) {
  localStorage.setItem('userFeedback', JSON.stringify(list));
  if (window.DB) window.DB.syncCollection('userFeedback');
}
function addFeedback(type, subject, message, rating) {
  const list = getFeedback();
  list.unshift({
    id: 'fb-' + Date.now(),
    type: type || 'feedback',
    subject: subject || '',
    message: message || '',
    rating: rating || 0,
    status: 'Open',
    by: (getCurrentUser() && getCurrentUser().email) || 'Anonymous',
    time: new Date().toISOString()
  });
  saveFeedback(list);
}
function getSupportTickets() {
  return JSON.parse(localStorage.getItem('supportTickets') || '[]');
}
function saveSupportTickets(list) {
  localStorage.setItem('supportTickets', JSON.stringify(list));
  if (window.DB) window.DB.syncCollection('supportTickets');
}
function addSupportTicket(subject, message, priority) {
  const list = getSupportTickets();
  list.unshift({
    id: 'TKT-' + Math.floor(100000 + Math.random() * 900000),
    subject: subject || '',
    message: message || '',
    priority: priority || 'Medium',
    status: 'Open',
    by: (getCurrentUser() && getCurrentUser().email) || 'Anonymous',
    time: new Date().toISOString()
  });
  saveSupportTickets(list);
  return list[0];
}

/* Feedback / rating for jobs */
function getJobReviews() {
  return JSON.parse(localStorage.getItem('jobReviews') || '[]');
}
function saveJobReviews(list) {
  localStorage.setItem('jobReviews', JSON.stringify(list));
  if (window.DB) window.DB.syncCollection('jobReviews');
}
function addJobReview(jobId, rating, comment) {
  const list = getJobReviews();
  list.unshift({
    id: 'rev-' + Date.now(),
    jobId: jobId,
    rating: rating || 0,
    comment: comment || '',
    by: (getCurrentUser() && getCurrentUser().email) || 'Anonymous',
    time: new Date().toISOString()
  });
  saveJobReviews(list);
}

/* Chat helpers (applicant <-> employer threading) */
function getChats() {
  return JSON.parse(localStorage.getItem('chats') || '[]');
}
function saveChats(list) {
  localStorage.setItem('chats', JSON.stringify(list));
  if (window.DB) window.DB.syncCollection('chats');
}
function sendChat(conversationId, from, fromName, message) {
  const list = getChats();
  let convo = list.find(function (c) { return c.id === conversationId; });
  if (!convo) {
    convo = { id: conversationId, messages: [], createdAt: new Date().toISOString() };
    list.push(convo);
  }
  convo.messages.push({
    from: from, fromName: fromName, text: message, time: new Date().toISOString()
  });
  saveChats(list);
}

/* Simple analytics: page view logging */
function logPageView(page) {
  const views = JSON.parse(localStorage.getItem('pageViews') || '[]');
  views.push({
    page: page || (location.pathname.split('/').pop() || 'index.html'),
    by: (getCurrentUser() && getCurrentUser().email) || 'guest',
    time: new Date().toISOString()
  });
  localStorage.setItem('pageViews', JSON.stringify(views));
}

/* Error logging */
function logAppError(source, message) {
  const errors = JSON.parse(localStorage.getItem('appErrors') || '[]');
  errors.push({
    source: source || 'app',
    message: message || '',
    time: new Date().toISOString()
  });
  localStorage.setItem('appErrors', JSON.stringify(errors));
  if (window.DB) window.DB.logActivity({ email: window.DB.currentEmail(), type: 'error', detail: message });
}

/* Console log helper used by simulated email/SMS */
function logToConsole(msg) {
  var el = document.getElementById('simConsole');
  if (el) {
    el.style.display = 'block';
    el.innerHTML += '<div>' + new Date().toLocaleTimeString() + ' — ' + msg + '</div>';
    el.scrollTop = el.scrollHeight;
  }
}

/* ============================================================
   Phase 3 - Job features: recently viewed, similar, compare,
   share, report, AI recommendations, advanced filters
   ============================================================ */

/* Recently viewed jobs */
function getRecentlyViewed() {
  return JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
}
function recordJobView(jobId) {
  const job = (getJobs() || []).find(function (j) { return String(j.id) === String(jobId); });
  if (!job) return;
  let list = getRecentlyViewed().filter(function (j) { return String(j.id) !== String(jobId); });
  list.unshift({ ...job, viewedAt: new Date().toISOString() });
  list = list.slice(0, 8);
  localStorage.setItem('recentlyViewed', JSON.stringify(list));
}
function clearRecentlyViewed() {
  localStorage.removeItem('recentlyViewed');
}

/* Similar jobs: same category or overlapping skills/location */
function getSimilarJobs(jobId, limit) {
  const job = (getJobs() || []).find(function (j) { return String(j.id) === String(jobId); });
  if (!job) return [];
  limit = limit || 3;
  return (getJobs() || []).filter(function (j) { return String(j.id) !== String(jobId); })
    .map(function (j) {
      let score = 0;
      if (j.category === job.category) score += 3;
      if (j.location && job.location && j.location.toLowerCase() === job.location.toLowerCase()) score += 2;
      if (j.degree && job.degree && (j.degree.toLowerCase().indexOf(job.degree.toLowerCase()) !== -1 ||
          job.degree.toLowerCase().indexOf(j.degree.toLowerCase()) !== -1)) score += 1;
      return { job: j, score: score };
    })
    .filter(function (x) { return x.score > 0; })
    .sort(function (a, b) { return b.score - a.score; })
    .slice(0, limit)
    .map(function (x) { return x.job; });
}

/* Compare jobs: store compare list, max 3-4 */
function getCompareList() {
  return JSON.parse(localStorage.getItem('compareList') || '[]');
}
function saveCompareList(list) {
  localStorage.setItem('compareList', JSON.stringify(list));
  if (window.DB) window.DB.syncCollection('compareList');
}
function addToCompare(jobId) {
  const list = getCompareList();
  if (list.find(function (j) { return String(j.id) === String(jobId); })) return 'already';
  if (list.length >= 4) return 'max';
  const job = (getJobs() || []).find(function (j) { return String(j.id) === String(jobId); });
  if (!job) return 'notfound';
  list.push(job);
  saveCompareList(list);
  return 'ok';
}
function removeFromCompare(jobId) {
  saveCompareList(getCompareList().filter(function (j) { return String(j.id) !== String(jobId); }));
}
function clearCompare() {
  localStorage.removeItem('compareList');
}

/* Report fake job (helper already in data.js's reportJob) */
/* Share job: uses Web Share API or copies link */
function shareJob(jobId) {
  const job = (getJobs() || []).find(function (j) { return String(j.id) === String(jobId); });
  if (!job) return;
  const url = location.origin + location.pathname.replace(/[^/]*$/, '') + 'job-details.html?job=' + job.id;
  const text = job.title + ' at ' + job.company + ' - ' + url;
  if (navigator.share) {
    navigator.share({ title: job.title, text: text, url: url })
      .catch(function () { });
  } else {
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.resolve())
      .then(function () { alert('🔗 Job link copied to clipboard!'); })
      .catch(function () { prompt('Copy the link:', url); });
  }
}

/* AI job recommendations (rules-based): match user profile skills/degree */
function getAIRecommendations(limit) {
  const p = getUserProfile();
  limit = limit || 3;
  const skillsStr = (p.skills || '').toLowerCase();
  const degree = (p.education && p.education.qualification || '').toLowerCase();
  const location = (p.city || p.state || '').toLowerCase();

  const scored = (getJobs() || []).map(function (j) {
    let score = 0;
    const cat = (j.category || '').toLowerCase();
    const degreeReq = (j.degree || '').toLowerCase();
    // education match
    if (degree && degreeReq) {
      if (degreeReq.indexOf(degree.split(' ')[0]) !== -1 || degree.indexOf(degreeReq.split(' ')[0]) !== -1) score += 3;
    }
    // skills keyword match
    ['python','java','sql','javascript','data','marketing','accounting','writing','design','ml','testing']
      .forEach(function (kw) {
        if (skillsStr.indexOf(kw) !== -1 && (j.title + j.description).toLowerCase().indexOf(kw) !== -1) score += 2;
      });
    // location match
    if (location && j.location && j.location.toLowerCase().indexOf(location) !== -1) score += 1;
    return { job: j, score: score };
  });
  return scored.filter(function (x) { return x.score > 0; })
    .sort(function (a, b) { return b.score - a.score; })
    .slice(0, limit)
    .map(function (x) { return x.job; });
}

/* Advanced filters for the jobs page */
function buildAdvancedFilterQuery(fields) {
  const q = {
    location: (fields.location || '').toLowerCase().trim(),
    minSalary: parseFloat(fields.minSalary) || 0,
    maxSalary: parseFloat(fields.maxSalary) || Infinity,
    skills: (fields.skills || '').toLowerCase().split(',').map(function (s) { return s.trim(); }).filter(Boolean),
    workMode: fields.workMode || '',
    jobType: fields.jobType || ''
  };
  return mirrorJobsForFilter().filter(function (j) {
    let ok = true;
    if (q.location && j.location && j.location.toLowerCase().indexOf(q.location) === -1) ok = false;
    if (ok && q.minSalary) {
      const sal = parseSalary(j.salary);
      if (sal && sal < q.minSalary) ok = false;
    }
    if (ok && isFinite(q.maxSalary) && q.maxSalary) {
      const sal = parseSalary(j.salary);
      if (sal && sal > q.maxSalary) ok = false;
    }
    if (ok && q.skills.length && !matchJobSkills(j, q.skills)) ok = false;
    if (ok && q.workMode) {
      const mode = ((j.workMode || (j.type === 'Remote' ? 'Remote' : 'On-site')) || '').toLowerCase();
      if (mode !== q.workMode.toLowerCase()) ok = false;
    }
    if (ok && q.jobType && (j.type || '').toLowerCase() !== q.jobType.toLowerCase()) ok = false;
    return ok;
  });
}

function mirrorJobsForFilter() { return getJobs(); }

function parseSalary(s) {
  const m = String(s || '').match(/([\d.]+)\s*(LPA|K|Lakh)/i);
  if (!m) return 0;
  const val = parseFloat(m[1]);
  const unit = m[2].toUpperCase();
  if (unit === 'LPA' || unit === 'LAKH' || unit === 'L') return val * 100000;
  if (unit === 'K') return val * 1000;
  return val;
}

function matchJobSkills(job, skills) {
  const text = (job.title + ' ' + job.description + ' ' + (job.skills || '')).toLowerCase();
  return skills.some(function (s) { return s && text.indexOf(s) !== -1; });
}

/* Job reviews for a job */
function getJobReviewsFor(jobId) {
  return getJobReviews().filter(function (r) { return String(r.jobId) === String(jobId); });
}

/* ============================================================
   Phase 4 - Application tracking helpers
   ============================================================ */

/* Application status progression flow */
const APP_FLOW = ['Submitted', 'Review', 'Interview', 'Offer', 'Rejected'];

/* Find an application by its internal record id */
function getApplicationById(id) {
  return (getApplications() || []).find(function (a) { return String(a.id) === String(id); });
}

/* Update an application's status (with optional metadata) */
function updateApplicationStatus(id, status, meta) {
  const apps = getApplications();
  const app = apps.find(function (a) { return String(a.id) === String(id); });
  if (!app) return false;
  app.status = status;
  app.history = app.history || [];
  app.history.push({
    status: status,
    time: new Date().toISOString(),
    note: (meta && meta.note) || '',
    by: (meta && meta.by) || 'System'
  });
  if (meta && meta.offer) app.offer = meta.offer;
  if (meta && meta.interview) app.interview = meta.interview;
  saveApplications(apps);
  return true;
}

/* Withdraw an application (only if not yet to offer/rejected) */
function withdrawApplication(id) {
  const apps = getApplications();
  const app = apps.find(function (a) { return String(a.id) === String(id); });
  if (!app) return false;
  if (app.status === 'Offer' || app.status === 'Rejected' || app.status === 'Withdrawn') {
    return false;
  }
  app.status = 'Withdrawn';
  app.history = app.history || [];
  app.history.push({ status: 'Withdrawn', time: new Date().toISOString(), note: 'Withdrawn by candidate', by: 'Candidate' });
  saveApplications(apps);
  return true;
}

/* Store an offer letter payload for an application */
function setOfferLetter(id, payload) {
  const apps = getApplications();
  const app = apps.find(function (a) { return String(a.id) === String(id); });
  if (!app) return false;
  app.offer = Object.assign({}, app.offer, payload, { issuedOn: new Date().toISOString() });
  saveApplications(apps);
  return true;
}

/* Get applications belonging to the current user */
function getMyApplications() {
  const user = getCurrentUser();
  if (!user) return [];
  return (getApplications() || []).filter(function (a) {
    return String(a.applicantEmail || a.applicant || '').toLowerCase() === String(user.email).toLowerCase();
  });
}

/* ============================================================
   Phase 5 - Employer helpers
   ============================================================ */

function getEmployerProfiles() {
  return JSON.parse(localStorage.getItem('employerProfiles') || '{}');
}
function saveEmployerProfiles(obj) {
  localStorage.setItem('employerProfiles', JSON.stringify(obj));
  if (window.DB) window.DB.syncCollection('employerProfiles');
}
function getEmployerProfile(email) {
  const all = getEmployerProfiles();
  return all[email] || null;
}
function saveEmployerProfile(email, profile) {
  const all = getEmployerProfiles();
  all[email] = Object.assign({}, all[email], profile, { updatedAt: new Date().toISOString() });
  saveEmployerProfiles(all);
}

/* Verify employer (simulated) */
function verifyEmployer(email) {
  const all = getEmployerProfiles();
  if (!all[email]) all[email] = { email: email };
  all[email].verified = true;
  all[email].verifiedAt = new Date().toISOString();
  saveEmployerProfiles(all);
  return true;
}

/* Bulk-add jobs from a lines array / text */
function bulkAddJobs(items) {
  const jobs = getJobs();
  const added = [];
  (items || []).forEach(function (spec) {
    const title = (spec.title || '').trim();
    const company = (spec.company || '').trim();
    if (!title || !company) return;
    const job = {
      id: 'job-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      title: title,
      company: company,
      location: (spec.location || '').trim(),
      salary: (spec.salary || '').trim(),
      type: spec.type || 'Full-time',
      category: spec.category || 'General',
      degree: spec.degree || '',
      description: (spec.description || '').trim(),
      status: 'approved',
      postedBy: 'employer',
      postedAt: new Date().toISOString()
    };
    jobs.push(job);
    added.push(job);
  });
  saveJobs(jobs);
  return added;
}

/* Shortlist / reject with reasons */
function shortlistApplication(id) {
  return updateApplicationStatus(id, 'Review', { note: 'Shortlisted by employer', by: 'Employer' });
}

/* ============================================================
   Phase 6 - Admin / content helpers
   ============================================================ */

function getAnnouncements() {
  return JSON.parse(localStorage.getItem('announcements') || '[]');
}
function saveAnnouncements(list) {
  localStorage.setItem('announcements', JSON.stringify(list));
  if (window.DB) window.DB.syncCollection('announcements');
}
function addAnnouncement(title, body) {
  const list = getAnnouncements();
  list.unshift({ id: 'ann-' + Date.now(), title: title, body: body, time: new Date().toISOString() });
  saveAnnouncements(list);
  return list[0];
}
function getFAQs() {
  return JSON.parse(localStorage.getItem('faqs') || '[]');
}
function saveFAQs(list) {
  localStorage.setItem('faqs', JSON.stringify(list));
  if (window.DB) window.DB.syncCollection('faqs');
}
function addFAQ(q, a) {
  const list = getFAQs();
  list.push({ id: 'faq-' + Date.now(), q: q, a: a });
  saveFAQs(list);
  return list[list.length - 1];
}

/* Website analytics from stored events */
function getAnalytics() {
  const views = JSON.parse(localStorage.getItem('pageViews') || '[]');
  const apps = getApplications();
  const users = getUsers();
  const jobs = getJobs();
  const sessions = JSON.parse(localStorage.getItem('userSessions') || '{}');
  const totalSessions = Object.keys(sessions).reduce(function (n, k) { return n + (sessions[k] || []).length; }, 0);
  return {
    pageViews: views,
    totalViews: views.length,
    totalApplications: apps.length,
    totalUsers: users.length,
    totalJobs: jobs.length,
    totalSessions: totalSessions,
    topPages: aggregateTop(views, 'page'),
    appsByStatus: aggregateBy(apps, 'status')
  };
}
function aggregateTop(arr, key) {
  const map = {};
  arr.forEach(function (x) { const k = x[key] || 'other'; map[k] = (map[k] || 0) + 1; });
  return Object.keys(map).map(function (k) { return { key: k, count: map[k] }; })
    .sort(function (a, b) { return b.count - a.count; }).slice(0, 6);
}
function aggregateBy(arr, key) {
  const map = {};
  arr.forEach(function (x) { const k = x[key] || 'Other'; map[k] = (map[k] || 0) + 1; });
  return map;
}

/* ============================================================
   Phase 10 - AI simulation helpers
   ============================================================ */

/* Resume analyzer: score based on completeness + keywords */
function analyzeResume() {
  const p = getUserProfile();
  let score = 0;
  const checks = [];
  if (p.name) { score += 10; checks.push({ ok: true, label: 'Name' }); } else checks.push({ ok: false, label: 'Name' });
  if (p.email) { score += 10; checks.push({ ok: true, label: 'Email' }); } else checks.push({ ok: false, label: 'Email' });
  if (p.mobile) { score += 10; checks.push({ ok: true, label: 'Mobile' }); } else checks.push({ ok: false, label: 'Mobile' });
  if (p.skills) { score += 15; checks.push({ ok: true, label: 'Skills' }); } else checks.push({ ok: false, label: 'Skills' });
  if (p.resume) { score += 15; checks.push({ ok: true, label: 'Resume file' }); } else checks.push({ ok: false, label: 'Resume file' });
  if (p.education && (p.education.qualification || p.education.college)) { score += 15; checks.push({ ok: true, label: 'Education' }); } else checks.push({ ok: false, label: 'Education' });
  if (p.work && p.work.company) { score += 15; checks.push({ ok: true, label: 'Work experience' }); } else checks.push({ ok: false, label: 'Work experience' });
  if (p.photo) { score += 10; checks.push({ ok: true, label: 'Photo' }); } else checks.push({ ok: false, label: 'Photo' });
  return { score: score, checks: checks, profile: p };
}

/* Skill gap analysis: compare profile skills to target role keywords */
function skillGapAnalysis(role) {
  const p = getUserProfile();
  const skillsStr = (p.skills || '').toLowerCase();
  const roleBank = {
    developer: ['javascript', 'html', 'css', 'python', 'java', 'sql', 'react'],
    data: ['sql', 'python', 'excel', 'statistics', 'machine learning', 'data analysis'],
    marketing: ['digital marketing', 'seo', 'content', 'social media', 'communication'],
    finance: ['accounting', 'excel', 'taxation', 'financial analysis', 'bookkeeping'],
    sales: ['communication', 'negotiation', 'customer service', 'crm'],
    default: ['communication', 'problem solving', 'teamwork', 'time management']
  };
  const bank = roleBank[role] || roleBank.default;
  const present = bank.filter(function (s) { return skillsStr.indexOf(s) !== -1; });
  const missing = bank.filter(function (s) { return skillsStr.indexOf(s) === -1; });
  const pct = Math.round((present.length / bank.length) * 100);
  return { present: present, missing: missing, matchPct: pct, role: role };
}

/* Career suggestions based on education/skills */
function careerSuggestions() {
  const p = getUserProfile();
  const skills = (p.skills || '').toLowerCase();
  const edu = (p.education && p.education.qualification || '').toLowerCase();
  const suggestions = [];
  if (skills.indexOf('python') !== -1 || skills.indexOf('java') !== -1 || edu.indexOf('b.tech') !== -1 || edu.indexOf('bca') !== -1) {
    suggestions.push({ role: 'Software Developer', why: 'Your technical skills suit software engineering roles.' });
  }
  if (skills.indexOf('marketing') !== -1 || edu.indexOf('bba') !== -1) {
    suggestions.push({ role: 'Marketing Executive', why: 'Your business/marketing background is a strong fit.' });
  }
  if (skills.indexOf('accounting') !== -1 || edu.indexOf('b.com') !== -1) {
    suggestions.push({ role: 'Accounts Executive', why: 'Your commerce background aligns with finance roles.' });
  }
  if (skills.indexOf('sql') !== -1 || skills.indexOf('data') !== -1) {
    suggestions.push({ role: 'Data Analyst', why: 'Your data skills are in high demand.' });
  }
  if (suggestions.length === 0) {
    suggestions.push({ role: 'Business Development Executive', why: 'A great entry role utilising communication and soft skills.' });
    suggestions.push({ role: 'Customer Support Executive', why: 'Great starting point for sharpening professional skills.' });
  }
  return suggestions;
}

/* Interview question generator by role */
function interviewQuestions(role) {
  const bank = {
    developer: ['Explain the difference between == and === in JavaScript.', 'How do you optimise page load performance?', 'Describe a complex bug you solved.'],
    data: ['What is the difference between SQL and NoSQL?', 'How do you deal with missing data?', 'Explain a project where you used data to make a decision.'],
    marketing: ['How do you measure the success of a campaign?', 'Describe a brand you admire and why.', 'How do you handle a tight budget?'],
    finance: ['Explain the difference between accounts payable and receivable.', 'What financial ratios do you rely on?', 'How do you ensure accuracy in reconciliations?'],
    default: ['Tell me about yourself.', 'What are your strengths and weaknesses?', 'Why do you want to work here?']
  };
  const qs = bank[role] || bank.default;
  return qs.concat(['Do you have any questions for us?']);
}

/* AI chatbot (rules-based) */
function aiChatbot(question) {
  const q = String(question || '').toLowerCase();
  if (q.indexOf('hello') !== -1 || q.indexOf('hi') !== -1) return 'Hello! I\u2019m Saarthi, your career assistant. Ask me about jobs, resumes, skills or interviews.';
  if (q.indexOf('resume') !== -1) return 'Make sure your resume has clear sections, quantifiable achievements and is tailored to each job. Use the AI Resume Analyzer to check your score!';
  if (q.indexOf('job') !== -1) return 'Browse verified jobs under the Jobs tab. Use advanced filters to narrow by location, salary and skills.';
  if (q.indexOf('skill') !== -1) return 'Use the AI Skill Gap Analysis to see what skills you need for your target role, then upskill free in the Learn section.';
  if (q.indexOf('interview') !== -1) return 'Prepare using the AI Interview Questions tool. Practice common role-specific questions and follow the STAR method.';
  if (q.indexOf('government') !== -1 || q.indexOf('sarkari') !== -1) return 'Check the Government section for sarkari naukri, defence exams, apprenticeships and skill development schemes.';
  if (q.indexOf('application') !== -1) return 'Track all your job applications in the Applications page, including status, interview schedules and offer letters.';
  if (q.indexOf('certificate') !== -1) return 'Use the Certificate Verification tool to verify certificates/documents using a simulated OTP.';
  return 'I can help with jobs, resumes, skills, interviews, government schemes and applications. Please ask a more specific question.';
}

/* ============================================================
   Phase 11 - Government feature helpers
   ============================================================ */

const GOV_SCHEMES = [
  { name: 'Pradhan Mantri Kaushal Vikas Yojana (PMKVY)', type: 'Skill Development', org: 'MSDE', desc: 'Free skill training with certification and placement assistance.' },
  { name: 'Skill India Mission', type: 'Skill Development', org: 'MSDE', desc: 'National mission to empower youth with industry-relevant skills.' },
  { name: 'National Apprenticeship Promotion Scheme (NAPS)', type: 'Apprenticeship', org: 'MSDE', desc: 'Subsidised apprenticeships across industries with on-the-job training.' },
  { name: 'Deen Dayal Upadhyaya Grameen Kaushalya Yojana (DDU-GKY)', type: 'Skill Development', org: 'Rural Development', desc: 'Placement-linked skill training for rural youth.' },
  { name: 'Pradhan Mantri Mudra Yojana (PMJDY)', type: 'Entrepreneurship', org: 'Finance', desc: 'Loans up to ₹10 lakh for micro and small enterprises.' },
  { name: 'Startup India', type: 'Entrepreneurship', org: 'DPIIT', desc: 'Handholding, funding and tax benefits for startups.' }
];

const EMPLOYMENT_OFFICES = [
  { state: 'Uttar Pradesh', office: 'UP Employment Exchange, Lucknow', city: 'Lucknow' },
  { state: 'Maharashtra', office: 'Mumbai Employment Exchange', city: 'Mumbai' },
  { state: 'Karnataka', office: 'Karnataka Employment Exchange, Bengaluru', city: 'Bengaluru' },
  { state: 'Tamil Nadu', office: 'Tamil Nadu Employment Office, Chennai', city: 'Chennai' },
  { state: 'Bihar', office: 'Bihar Employment Exchange, Patna', city: 'Patna' },
  { state: 'Delhi', office: 'Delhi Employment Office', city: 'New Delhi' },
  { state: 'West Bengal', office: 'West Bengal Employment Bank, Kolkata', city: 'Kolkata' },
  { state: 'Telangana', office: 'Telangana Employment Office, Hyderabad', city: 'Hyderabad' }
];

function getGovSchemes() { return GOV_SCHEMES; }
function getEmploymentOffices() { return EMPLOYMENT_OFFICES; }

/* Certificate verification (simulated OTP) */
function verifyCertificate(regNo) {
  const certs = JSON.parse(localStorage.getItem('verifiedCertificates') || '[]');
  const found = certs.find(function (c) { return c.regNo === regNo; });
  if (found) return { ok: true, cert: found };
  return { ok: false, msg: 'No certificate found with this registration number. Please check and try again.' };
}
