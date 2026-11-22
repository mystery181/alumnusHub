/**
 * AlumnusHub - Centralized University Alumni & Mentorship Database
 * Multi-Disciplinary Network: B.Tech, BCA, MCA, MBA, B.Sc, M.Tech
 */

const DEFAULT_DATA = {
  users: [
    {
      id: "usr_admin_1",
      name: "Dr. Arvind Kumar Sharma",
      email: "admin@alumnus.edu",
      role: "admin",
      department: "Computer Science & Engineering",
      designation: "Head of Department & Alumni Patron",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      phone: "+91 98765 43210",
      joinedDate: "2018-07-10"
    },
    {
      id: "usr_alumni_1",
      name: "Aman Verma",
      email: "alumni@tech.com",
      role: "alumni",
      department: "B.Tech",
      batch: "2021",
      company: "Google",
      designation: "Senior Software Engineer",
      domain: "Artificial Intelligence & ML",
      location: "Bengaluru, Karnataka",
      skills: ["Python", "TensorFlow", "System Design", "Distributed Systems"],
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
      linkedin: "https://linkedin.com/in/amanverma-alumnus",
      bio: "B.Tech CSE Graduate. Guiding juniors across B.Tech, BCA, and MCA in cracking Tier-1 tech interviews.",
      availableForMentorship: true,
      sessionsCompleted: 24
    },
    {
      id: "usr_alumni_2",
      name: "Pooja Trivedi",
      email: "pooja.t@cloudcorp.com",
      role: "alumni",
      department: "BCA",
      batch: "2020",
      company: "Microsoft",
      designation: "Cloud Solution Architect",
      domain: "Cloud & DevOps",
      location: "Hyderabad, Telangana",
      skills: ["Azure", "Docker", "Kubernetes", "DevOps", "Microservices"],
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      linkedin: "https://linkedin.com/in/poojatrivedi-alumnus",
      bio: "BCA Alumna specializing in enterprise cloud architecture. Helping with Azure certifications and DevOps.",
      availableForMentorship: true,
      sessionsCompleted: 28
    },
    {
      id: "usr_alumni_3",
      name: "Rohit Srivastava",
      email: "rohit.s@innovate.io",
      role: "alumni",
      department: "B.Tech",
      batch: "2019",
      company: "Amazon",
      designation: "Full Stack Tech Lead",
      domain: "Full Stack Web Development",
      location: "Gurugram, Haryana",
      skills: ["React", "Node.js", "MongoDB", "Next.js", "TypeScript"],
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      linkedin: "https://linkedin.com/in/rohitsrivastava-alumnus",
      bio: "B.Tech Alumnus. Full-stack lead passionate about scalable web architecture and live code reviews.",
      availableForMentorship: true,
      sessionsCompleted: 35
    },
    {
      id: "usr_alumni_4",
      name: "Ananya Roy",
      email: "ananya.r@amazon.com",
      role: "alumni",
      department: "MBA",
      batch: "2021",
      company: "Amazon Operations",
      designation: "Senior Product & Strategy Manager",
      domain: "Product & Business Strategy",
      location: "Bengaluru, Karnataka",
      skills: ["Product Management", "FinTech", "Agile Leadership", "Business Analytics"],
      avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80",
      linkedin: "https://linkedin.com/in/ananyaroy-alumnus",
      bio: "MBA Alumna. Eager to mentor MBA and engineering students in product management and consulting roles.",
      availableForMentorship: true,
      sessionsCompleted: 21
    },
    {
      id: "usr_alumni_5",
      name: "Sneha Patel",
      email: "sneha.p@analytics.com",
      role: "alumni",
      department: "B.Sc",
      batch: "2022",
      company: "Deloitte",
      designation: "Data Analytics Consultant",
      domain: "Data Science & Analytics",
      location: "Mumbai, Maharashtra",
      skills: ["PowerBI", "SQL", "Python", "Tableau", "Statistical Modeling"],
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      linkedin: "https://linkedin.com/in/snehapatel-alumnus",
      bio: "B.Sc Computer Science graduate. Helping students translate academic projects to industry data analytics.",
      availableForMentorship: true,
      sessionsCompleted: 16
    },
    {
      id: "usr_alumni_6",
      name: "Vikram Singhania",
      email: "vikram@cybersecure.org",
      role: "alumni",
      department: "MCA",
      batch: "2018",
      company: "TCS Cyber Defense",
      designation: "Cyber Security Lead Analyst",
      domain: "Cyber Security",
      location: "Noida, Uttar Pradesh",
      skills: ["Ethical Hacking", "Network Defense", "Penetration Testing", "Zero Trust"],
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      linkedin: "https://linkedin.com/in/vikramsinghania-alumnus",
      bio: "MCA Alumnus. Specialist in enterprise threat intelligence and zero-trust cybersecurity frameworks.",
      availableForMentorship: true,
      sessionsCompleted: 19
    },
    {
      id: "usr_alumni_7",
      name: "Megha Singhal",
      email: "megha.s@nvidia.com",
      role: "alumni",
      department: "M.Tech",
      batch: "2019",
      company: "NVIDIA",
      designation: "Staff AI & Deep Learning Research Scientist",
      domain: "Artificial Intelligence & ML",
      location: "Bengaluru, Karnataka",
      skills: ["Deep Learning", "CUDA", "PyTorch", "Computer Vision", "LLMs"],
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      linkedin: "https://linkedin.com/in/meghasinghal-alumnus",
      bio: "M.Tech CSE Alumna. Mentoring students targeting research laboratories, core AI engineering, and PhD applications.",
      availableForMentorship: true,
      sessionsCompleted: 27
    },
    {
      id: "usr_alumni_8",
      name: "Adv. Rajeshwar Nath Mishra",
      email: "adv.rajeshwar@supremecourt.in",
      role: "alumni",
      department: "Law (LL.B / LL.M)",
      batch: "2015",
      company: "Supreme Court of India & High Court",
      designation: "Senior Advocate & Legal Counsel",
      domain: "Law, Judiciary & Corporate Legal",
      location: "New Delhi & Prayagraj",
      skills: ["Constitutional Law", "Corporate Litigation", "Arbitration", "Intellectual Property"],
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
      linkedin: "https://linkedin.com/in/adv-rajeshwar-mishra",
      bio: "Distinguished legal counsel. Guiding students in cracking Judicial Services (PCS-J), LL.M prep, and corporate law careers.",
      availableForMentorship: true,
      sessionsCompleted: 31
    },
    {
      id: "usr_alumni_9",
      name: "Priyanka Deshmukh, IAS",
      email: "priyanka.deshmukh@nic.in",
      role: "alumni",
      department: "B.A. / Civil Services",
      batch: "2017",
      company: "Ministry of Personnel & Public Administration",
      designation: "Indian Administrative Service (IAS) Officer",
      domain: "Civil Services & Public Administration",
      location: "New Delhi",
      skills: ["UPSC CSE Strategy", "Public Policy", "Ethics & Governance", "Interview Guidance"],
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      linkedin: "https://linkedin.com/in/priyanka-deshmukh-ias",
      bio: "UPSC CSE All India Rank holder. Mentoring aspirants on answer writing, essay strategy, and personality tests.",
      availableForMentorship: true,
      sessionsCompleted: 42
    },
    {
      id: "usr_alumni_10",
      name: "Dr. Sandeep Vardhan",
      email: "dr.sandeep@aiims.edu",
      role: "alumni",
      department: "Medicine & Health Sciences",
      batch: "2016",
      company: "AIIMS New Delhi",
      designation: "Associate Professor & Senior Surgeon",
      domain: "Healthcare, Medicine & Bio-Tech",
      location: "New Delhi",
      skills: ["Clinical Research", "Surgical Science", "Medical Technology", "Public Health"],
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80",
      linkedin: "https://linkedin.com/in/dr-sandeep-vardhan",
      bio: "Medical educator and surgeon. Mentoring candidates in healthcare tech, postgraduate medical entrance, and clinical research.",
      availableForMentorship: true,
      sessionsCompleted: 19
    },
    {
      id: "usr_alumni_11",
      name: "Kavita Ramachandran",
      email: "kavita.r@tatasons.com",
      role: "alumni",
      department: "B.Com / Finance",
      batch: "2018",
      company: "Tata Sons / Tata Capital",
      designation: "Vice President - Investment Banking & M&A",
      domain: "Banking, Finance & Investment",
      location: "Mumbai, Maharashtra",
      skills: ["Financial Modeling", "Valuation", "M&A", "Chartered Financial Analysis (CFA)"],
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      linkedin: "https://linkedin.com/in/kavita-ramachandran",
      bio: "Finance leader guiding commerce and management students in cracking Wall Street, Dalal Street, and top investment banks.",
      availableForMentorship: true,
      sessionsCompleted: 26
    },
    {
      id: "usr_alumni_12",
      name: "Siddharth Sen",
      email: "siddharth.sen@hindustantimes.com",
      role: "alumni",
      department: "Media & Mass Communication",
      batch: "2019",
      company: "National News Network",
      designation: "Senior Investigative Journalist & Chief Editor",
      domain: "Journalism, Media & Communications",
      location: "Noida / New Delhi",
      skills: ["Investigative Reporting", "Digital Media", "Documentary Filmmaking", "Broadcast"],
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      linkedin: "https://linkedin.com/in/siddharth-sen-media",
      bio: "Investigative journalist helping students build portfolios, master digital storytelling, and break into mainstream news media.",
      availableForMentorship: true,
      sessionsCompleted: 15
    },
    {
      id: "usr_alumni_13",
      name: "Harshita Agarwal",
      email: "harshita@ecoventure.org",
      role: "alumni",
      department: "B.Tech / MBA",
      batch: "2020",
      company: "GreenRoot CleanTech (Funded Series-A)",
      designation: "Co-Founder & Chief Executive Officer",
      domain: "Entrepreneurship & Startups",
      location: "Bengaluru, Karnataka",
      skills: ["Venture Capital Pitching", "Product-Market Fit", "Go-To-Market", "Fundraising"],
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      linkedin: "https://linkedin.com/in/harshita-agarwal-founder",
      bio: "Forbes 30U30 Nominee. Passionate about helping student founders build MVPs, pitch angel investors, and raise pre-seed capital.",
      availableForMentorship: true,
      sessionsCompleted: 33
    },
    {
      id: "usr_student_1",
      name: "Ayush Saxena",
      email: "student@alumnus.edu",
      rollNo: "TECH/2024/042",
      role: "student",
      department: "B.Tech",
      currentSemester: "Semester 5",
      batch: "2026",
      interests: ["Full Stack Web Development", "AI/ML", "Cloud Systems"],
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
      phone: "+91 91234 56789"
    }
  ],

  events: [
    {
      id: "evt_1",
      title: "Tech Talk: Cracking Tier-1 Tech Interviews & System Design",
      category: "Tech Talk",
      badge: "Upcoming Live",
      date: "2026-12-05",
      time: "06:30 PM - 08:00 PM IST",
      mode: "Virtual (Google Meet)",
      meetLink: "https://meet.google.com/alm-tech-talk",
      venue: "Online Conference Room 1",
      speakerName: "Aman Verma",
      speakerRole: "Senior Software Engineer @ Google (B.Tech '21)",
      speakerAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
      thumbnail: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
      summary: "Gain first-hand insights on DSA mastery, system design rounds, and resume building strategies directly from a Google alumnus.",
      fullDisclosure: {
        agenda: [
          "06:30 PM: Welcome & Alumni Introduction",
          "06:45 PM: Core Roadmap: DSA vs Development vs Real-world Projects",
          "07:15 PM: Live System Design Case Study: Scalable Messaging App",
          "07:45 PM: Open Q&A and Live Resume Teardown"
        ],
        prerequisites: "Open to students across B.Tech, BCA, B.Sc, MCA, M.Tech, and MBA.",
        resourcesUrl: "https://alumnushub.edu/resources/tier1-prep-kit.pdf",
        totalSeats: 250,
        registeredCount: 164
      }
    },
    {
      id: "evt_2",
      title: "Hands-on Workshop: Building & Deploying Microservices on AWS",
      category: "Workshop",
      badge: "Hands-on Lab",
      date: "2026-12-12",
      time: "02:00 PM - 05:00 PM IST",
      mode: "Hybrid (Campus Lab 3 + Stream)",
      meetLink: "https://meet.google.com/alm-aws-cloud",
      venue: "Main Computer Center, Lab 3 & Online",
      speakerName: "Rohit Srivastava",
      speakerRole: "Full Stack Lead Engineer @ Amazon (B.Tech '19)",
      speakerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
      summary: "A practical live coding session covering containerization with Docker and automated deployment using AWS ECS and CloudFormation.",
      fullDisclosure: {
        agenda: [
          "02:00 PM: Microservices vs Monolith Architectural Patterns",
          "02:45 PM: Dockerizing Node.js and Python microservices",
          "03:45 PM: Deploying on AWS with CI/CD Pipelines",
          "04:30 PM: Architecture debugging and certificate distribution"
        ],
        prerequisites: "Laptop with Docker Desktop and VS Code installed.",
        resourcesUrl: "https://github.com/alumnushub/aws-microservices-starter",
        totalSeats: 120,
        registeredCount: 94
      }
    },
    {
      id: "evt_3",
      title: "Annual Alumni Grand Reunion & Networking Summit 2026-2027",
      category: "Reunion",
      badge: "Campus Event",
      date: "2026-12-20",
      time: "10:00 AM - 07:00 PM IST",
      mode: "Offline On-Campus",
      meetLink: "https://maps.google.com/?q=University+Auditorium",
      venue: "University Central Auditorium & Convocation Lawn",
      speakerName: "Distinguished Alumni Panel",
      speakerRole: "Leaders across B.Tech, BCA, MCA, MBA & B.Sc Batches",
      speakerAvatar: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=200&q=80",
      thumbnail: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
      summary: "Reconnect with your professors, batchmates, and seniors! Enjoy cultural events, panel discussions, gala dinner, and awards.",
      fullDisclosure: {
        agenda: [
          "10:00 AM: Registration & Nostalgia High-Tea",
          "11:30 AM: Keynote by Hon. Vice Chancellor & Alumni Achievers",
          "01:30 PM: Networking Lunch across Batches",
          "03:30 PM: Student-Alumni Mentorship Circle",
          "05:30 PM: Cultural Gala & Dinner"
        ],
        prerequisites: "Open to all verified Alumni, students, and faculty.",
        resourcesUrl: "https://alumnushub.edu/invitation-summit2026.pdf",
        totalSeats: 600,
        registeredCount: 420
      }
    },
    {
      id: "evt_4",
      title: "Masterclass: Enterprise Cybersecurity & Zero Trust Frameworks",
      category: "Tech Talk",
      badge: "Industry Insight",
      date: "2026-12-28",
      time: "05:00 PM - 06:30 PM IST",
      mode: "Virtual (Zoom Webinar)",
      meetLink: "https://zoom.us/j/alm-cyber-sec-talk",
      venue: "Online Webinar Portal",
      speakerName: "Vikram Singhania",
      speakerRole: "Lead Security Analyst @ TCS Cyber Defense (MCA '18)",
      speakerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
      summary: "Understand how modern fortune-500 companies protect mission-critical systems against ransomware, zero-day exploits, and supply-chain attacks.",
      fullDisclosure: {
        agenda: [
          "05:00 PM: Introduction to Defense-in-depth and Zero Trust",
          "05:30 PM: Real-world Incident Response Case Studies",
          "06:00 PM: Roadmap for ethical hacking and OSCP/CEH certifications",
          "06:20 PM: Live Q&A"
        ],
        prerequisites: "Basic understanding of networking and operating systems.",
        resourcesUrl: "https://alumnushub.edu/cyber-security-guide.pdf",
        totalSeats: 200,
        registeredCount: 145
      }
    }
  ],

  donations: [
    {
      id: "TXN-ALM-89211",
      donorName: "Rajesh K. Gupta",
      university: "MNNIT Allahabad (Motilal Nehru National Institute of Technology)",
      batch: "2014",
      degree: "B.Tech",
      company: "Oracle India",
      amount: 50000,
      purpose: "Computer Lab Infrastructure",
      paymentMethod: "UPI / QR Code",
      date: "2026-11-18",
      status: "Completed",
      receiptNo: "REC-2026-0941",
      donorMessage: "Proud to support modern GPUs and hardware for students across all engineering and computing programs."
    },
    {
      id: "TXN-ALM-89212",
      donorName: "Neha Chawla",
      university: "Banaras Hindu University (BHU), Varanasi",
      batch: "2017",
      degree: "MBA",
      company: "Cognizant",
      amount: 25000,
      purpose: "Student Merit Scholarships",
      paymentMethod: "Credit Card",
      date: "2026-11-15",
      status: "Completed",
      receiptNo: "REC-2026-0938",
      donorMessage: "In honor of my professors who supported me throughout my academic journey."
    },
    {
      id: "TXN-ALM-89213",
      donorName: "Ankit Jaiswal",
      university: "University of Delhi (DU), New Delhi",
      batch: "2016",
      degree: "BCA",
      company: "Wipro Technologies",
      amount: 15000,
      purpose: "Research Library Digital Books",
      paymentMethod: "Net Banking",
      date: "2026-11-11",
      status: "Completed",
      receiptNo: "REC-2026-0925",
      donorMessage: "Contributing toward digital access to ACM and IEEE research publications."
    },
    {
      id: "TXN-ALM-89214",
      donorName: "Vikram Singhania",
      university: "Jawaharlal Nehru University (JNU), New Delhi",
      batch: "2018",
      degree: "MCA",
      company: "TCS Cyber Defense",
      amount: 30000,
      purpose: "Innovation & Incubation Center",
      paymentMethod: "NEFT / RTGS Transfer",
      date: "2026-11-08",
      status: "Completed",
      receiptNo: "REC-2026-0919",
      donorMessage: "Eager to see student startups flourish from our university campus."
    },
    {
      id: "TXN-ALM-89215",
      donorName: "Dr. Arvind Kumar Sharma",
      university: "University of Allahabad, Prayagraj",
      batch: "Faculty Donor",
      degree: "Ph.D. / M.Tech",
      company: "University Faculty Fund",
      amount: 20000,
      purpose: "Campus Development & Student Welfare",
      paymentMethod: "Institutional Cheque / DD",
      date: "2026-11-02",
      status: "Completed",
      receiptNo: "REC-2026-0902",
      donorMessage: "Matching alumni support to foster academic excellence across the institution."
    }
  ],

  mentorshipSessions: [
    {
      id: "mnt_1",
      mentorId: "usr_alumni_1",
      mentorName: "Aman Verma",
      studentId: "usr_student_1",
      studentName: "Ayush Saxena",
      topic: "DSA Preparation & Mock Technical Interview",
      domain: "Artificial Intelligence & ML",
      date: "2026-12-08",
      timeSlot: "07:00 PM IST",
      status: "Confirmed",
      meetUrl: "https://meet.google.com/alm-mnt-001",
      notes: "Focusing on LeetCode Medium dynamic programming and tree traversals."
    }
  ],

  jobs: [
    {
      id: "job_1",
      title: "Associate Software Development Engineer (SDE-1)",
      company: "Google India",
      location: "Bengaluru / Hyderabad (Hybrid)",
      type: "Full-Time",
      postedBy: "Aman Verma (Google SWE, Batch '21)",
      alumniId: "usr_alumni_1",
      domain: "Engineering & Tech",
      experience: "0-2 Years / 2025-2026 Batch",
      salaryRange: "₹22 - 28 LPA",
      tags: ["C++", "Java", "Python", "DSA", "Distributed Systems"],
      applyUrl: "https://careers.google.com",
      description: "Direct team referral for fresh engineering grads in Google Cloud & Core Systems. Fast-track screening for applicants who clear preliminary resume review.",
      referralsCount: 4
    },
    {
      id: "job_2",
      title: "Cloud Solutions & DevOps Trainee",
      company: "Microsoft IDC",
      location: "Hyderabad / Noida",
      type: "Full-Time",
      postedBy: "Pooja Trivedi (Microsoft Architect, Batch '20)",
      alumniId: "usr_alumni_2",
      domain: "Cloud & Infrastructure",
      experience: "Fresher / 0-1 Years",
      salaryRange: "₹16 - 20 LPA",
      tags: ["Azure", "Docker", "Linux", "Kubernetes", "PowerShell"],
      applyUrl: "https://careers.microsoft.com",
      description: "Looking for enthusiastic BCA, MCA, and B.Tech grads with strong Linux and cloud fundamentals. Internal hiring priority for our alma mater.",
      referralsCount: 7
    },
    {
      id: "job_3",
      title: "Investment Banking & Corporate Finance Analyst",
      company: "Tata Capital / Tata Sons",
      location: "Mumbai, Maharashtra",
      type: "Full-Time",
      postedBy: "Kavita Ramachandran (VP Investment Banking, Batch '18)",
      alumniId: "usr_alumni_11",
      domain: "Finance & Banking",
      experience: "0-2 Years (B.Com / MBA / Eco)",
      salaryRange: "₹14 - 18 LPA",
      tags: ["Financial Modeling", "Valuation", "Excel", "Equity Research"],
      applyUrl: "https://tatacapital.com/careers",
      description: "Direct referral into M&A and corporate valuations desk. High learning curve, direct client exposure, and deal closing mentorship.",
      referralsCount: 3
    },
    {
      id: "job_4",
      title: "Junior Legal Associate & Judicial Researcher",
      company: "Apex Legal Partners (Supreme Court Chamber)",
      location: "New Delhi",
      type: "Full-Time / Apprenticeship",
      postedBy: "Adv. Rajeshwar Mishra (Senior Advocate, Batch '15)",
      alumniId: "usr_alumni_8",
      domain: "Law & Legal Services",
      experience: "Fresher LL.B / LL.M",
      salaryRange: "₹8 - 12 LPA + Litigation Perks",
      tags: ["Constitutional Law", "Legal Drafting", "Court Briefs", "Arbitration"],
      applyUrl: "https://barcouncilofindia.org",
      description: "Chamber apprenticeship for hardworking law graduates. Daily exposure to Supreme Court and High Court proceedings, drafting petitions and cross-examinations.",
      referralsCount: 2
    },
    {
      id: "job_5",
      title: "Associate Product Manager (APM) Intern",
      company: "Amazon Operations",
      location: "Bengaluru, Karnataka",
      type: "Internship (6 Months)",
      postedBy: "Ananya Roy (Senior PM, Batch '21)",
      alumniId: "usr_alumni_4",
      domain: "Product Management",
      experience: "Pre-Final / Final Year (MBA / B.Tech)",
      salaryRange: "₹75,000 / month stipend",
      tags: ["Product Roadmaps", "SQL", "A/B Testing", "User Metrics"],
      applyUrl: "https://amazon.jobs",
      description: "Fast-track APM internship leading to full-time PPO. Direct referral with portfolio and resume guidance before internal submission.",
      referralsCount: 9
    },
    {
      id: "job_6",
      title: "Public Policy & Governance Research Fellow",
      company: "Centre for Policy & Administrative Excellence",
      location: "New Delhi",
      type: "Fellowship (1 Year)",
      postedBy: "Priyanka Deshmukh, IAS (Civil Services, Batch '17)",
      alumniId: "usr_alumni_9",
      domain: "Civil Services & Governance",
      experience: "Graduates across any discipline",
      salaryRange: "₹50,000 / month Fellowship",
      tags: ["Public Policy", "Socio-Economic Research", "Governance", "Analytics"],
      applyUrl: "https://niti.gov.in",
      description: "Ideal for UPSC / State PCS aspirants wanting hands-on exposure to national welfare policy formulation, scheme implementation, and government documentation.",
      referralsCount: 5
    }
  ],

  referralApplications: [],

  highlights: [
    {
      type: "alumni",
      badge: "🎓 Top Alumni Spotlight",
      title: "Aman Verma (B.Tech '21) Senior SWE @ Google",
      link: "mentorship.html"
    },
    {
      type: "event",
      badge: "📅 Next Event: Tech Talk",
      title: "Cracking Tier-1 Tech Interviews (Dec 5th)",
      link: "events.html"
    },
    {
      type: "job",
      badge: "✨ New Job Posts",
      title: "Top MNCs hiring B.Tech, BCA, MCA, MBA & B.Sc Batches",
      link: "directory.html"
    }
  ]
};

// Storage Layer - Always keep data fresh and updated with multi-course mentors
function initStorage() {
  const isV5 = localStorage.getItem("alumnushub_multicourse_v5");
  if (!isV5) {
    localStorage.setItem("alumnushub_users", JSON.stringify(DEFAULT_DATA.users));
    localStorage.setItem("alumnushub_events", JSON.stringify(DEFAULT_DATA.events));
    localStorage.setItem("alumnushub_donations", JSON.stringify(DEFAULT_DATA.donations));
    localStorage.setItem("alumnushub_mentorships", JSON.stringify(DEFAULT_DATA.mentorshipSessions));
    localStorage.setItem("alumnushub_jobs", JSON.stringify(DEFAULT_DATA.jobs));
    localStorage.setItem("alumnushub_referrals", JSON.stringify(DEFAULT_DATA.referralApplications));
    localStorage.setItem("alumnushub_highlights", JSON.stringify(DEFAULT_DATA.highlights));
    localStorage.setItem("alumnushub_multicourse_v5", "true");
    localStorage.setItem("alumnushub_initialized", "true");
  }
}

const DB = {
  getUsers: () => JSON.parse(localStorage.getItem("alumnushub_users") || "[]"),
  saveUsers: (users) => localStorage.setItem("alumnushub_users", JSON.stringify(users)),

  getEvents: () => JSON.parse(localStorage.getItem("alumnushub_events") || "[]"),
  saveEvents: (events) => localStorage.setItem("alumnushub_events", JSON.stringify(events)),

  getDonations: () => JSON.parse(localStorage.getItem("alumnushub_donations") || "[]"),
  saveDonations: (donations) => localStorage.setItem("alumnushub_donations", JSON.stringify(donations)),

  getMentorships: () => JSON.parse(localStorage.getItem("alumnushub_mentorships") || "[]"),
  saveMentorships: (mentorships) => localStorage.setItem("alumnushub_mentorships", JSON.stringify(mentorships)),

  getJobs: () => JSON.parse(localStorage.getItem("alumnushub_jobs") || "[]"),
  saveJobs: (jobs) => localStorage.setItem("alumnushub_jobs", JSON.stringify(jobs)),

  getReferrals: () => JSON.parse(localStorage.getItem("alumnushub_referrals") || "[]"),
  saveReferrals: (refs) => localStorage.setItem("alumnushub_referrals", JSON.stringify(refs)),

  getCurrentUser: () => {
    const userJson = localStorage.getItem("alumnushub_current_user");
    return userJson ? JSON.parse(userJson) : null;
  },
  setCurrentUser: (user) => {
    if (user) {
      localStorage.setItem("alumnushub_current_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("alumnushub_current_user");
    }
  }
};

initStorage();
