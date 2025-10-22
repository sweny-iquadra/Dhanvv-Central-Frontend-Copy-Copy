import { UserRole } from '../constants/userRoles';
import { OrderStatus } from '../constants/orderStatus';
import { PaymentStatus } from '../constants/paymentStatus';
import { StaffRole } from '../constants/staffRoles';

// Initial Laboratories data (used as default)
export const initialLaboratories = [
    {
        id: 1,
        name: 'MedLab Diagnostics',
        address: '123 Medical Center Drive, New York, NY 10001',
        phone: '212-555-0101',
        email: 'contact@medlab.com',
        operatingHours: 'Mon-Sat: 7:00 AM - 8:00 PM, Sun: 8:00 AM - 4:00 PM',
        status: 'Active',
        servicesOffered: ['Blood Tests', 'Urine Tests', 'Radiology', 'Pathology'],
        established: '2015',
        certifications: ['CAP', 'CLIA', 'ISO 15189']
    },
    {
        id: 2,
        name: 'HealthFirst Labs',
        address: '456 Wellness Avenue, Los Angeles, CA 90001',
        phone: '310-555-0202',
        email: 'info@healthfirstlabs.com',
        operatingHours: 'Mon-Fri: 6:00 AM - 9:00 PM, Sat-Sun: 8:00 AM - 6:00 PM',
        status: 'Active',
        servicesOffered: ['Clinical Chemistry', 'Hematology', 'Microbiology', 'Immunology'],
        established: '2018',
        certifications: ['CAP', 'CLIA']
    },
    {
        id: 3,
        name: 'QuickTest Laboratory',
        address: '789 Rapid Care Blvd, Chicago, IL 60601',
        phone: '312-555-0303',
        email: 'service@quicktest.com',
        operatingHours: 'Mon-Sun: 24/7',
        status: 'Active',
        servicesOffered: ['Express Testing', 'COVID-19', 'Drug Screening', 'DNA Testing'],
        established: '2020',
        certifications: ['CLIA', 'ISO 15189']
    },
    {
        id: 4,
        name: 'CityWide Diagnostics',
        address: '234 Healthcare Plaza, Miami, FL 33101',
        phone: '305-555-0404',
        email: 'info@citywidediag.com',
        operatingHours: 'Mon-Fri: 7:00 AM - 7:00 PM, Sat: 8:00 AM - 2:00 PM',
        status: 'Active',
        servicesOffered: ['Blood Tests', 'X-Ray', 'ECG', 'Ultrasound'],
        established: '2017',
        certifications: ['CAP', 'CLIA']
    },
    {
        id: 5,
        name: 'Precision Lab Services',
        address: '567 Science Drive, Boston, MA 02101',
        phone: '617-555-0505',
        email: 'contact@precisionlab.com',
        operatingHours: 'Mon-Sat: 6:30 AM - 8:30 PM, Sun: 9:00 AM - 5:00 PM',
        status: 'Active',
        servicesOffered: ['Genetic Testing', 'Molecular Diagnostics', 'Toxicology', 'Pathology'],
        established: '2019',
        certifications: ['CAP', 'CLIA', 'ISO 15189', 'COLA']
    },
    {
        id: 6,
        name: 'WellCare Laboratory',
        address: '890 Medical Way, Seattle, WA 98101',
        phone: '206-555-0606',
        email: 'support@wellcarelab.com',
        operatingHours: 'Mon-Fri: 7:00 AM - 6:00 PM, Sat: 8:00 AM - 3:00 PM',
        status: 'Active',
        servicesOffered: ['Blood Work', 'Allergy Testing', 'Hormone Testing', 'Wellness Panels'],
        established: '2016',
        certifications: ['CLIA', 'ISO 15189']
    },
    {
        id: 7,
        name: 'MetroCare Labs',
        address: '345 Downtown Street, Atlanta, GA 30301',
        phone: '404-555-0707',
        email: 'hello@metrocarelab.com',
        operatingHours: 'Mon-Sun: 24/7',
        status: 'Active',
        servicesOffered: ['Emergency Testing', 'Routine Blood Work', 'Drug Screening', 'STD Testing'],
        established: '2021',
        certifications: ['CLIA']
    },
    {
        id: 8,
        name: 'Advanced Diagnostics Center',
        address: '678 Innovation Blvd, Austin, TX 78701',
        phone: '512-555-0808',
        email: 'info@advanceddiag.com',
        operatingHours: 'Mon-Fri: 6:00 AM - 8:00 PM, Sat-Sun: 7:00 AM - 5:00 PM',
        status: 'Active',
        servicesOffered: ['Molecular Testing', 'Cancer Screening', 'Genetic Analysis', 'Blood Tests'],
        established: '2014',
        certifications: ['CAP', 'CLIA', 'ISO 15189']
    },
    {
        id: 9,
        name: 'RapidResults Laboratory',
        address: '901 Express Lane, Denver, CO 80201',
        phone: '303-555-0909',
        email: 'service@rapidresults.com',
        operatingHours: 'Mon-Sat: 7:00 AM - 9:00 PM, Sun: 8:00 AM - 6:00 PM',
        status: 'Active',
        servicesOffered: ['Fast Track Testing', 'COVID-19', 'Flu Testing', 'Blood Work'],
        established: '2020',
        certifications: ['CLIA', 'ISO 15189']
    },
    {
        id: 10,
        name: 'Sunrise Medical Labs',
        address: '112 Morning View, Portland, OR 97201',
        phone: '503-555-1010',
        email: 'contact@sunriselab.com',
        operatingHours: 'Mon-Fri: 6:00 AM - 7:00 PM, Sat: 7:00 AM - 4:00 PM',
        status: 'Active',
        servicesOffered: ['Blood Tests', 'Urinalysis', 'Vitamin Testing', 'Wellness Screening'],
        established: '2018',
        certifications: ['CAP', 'CLIA']
    },
    {
        id: 11,
        name: 'Elite Health Diagnostics',
        address: '223 Premium Plaza, San Francisco, CA 94101',
        phone: '415-555-1111',
        email: 'info@elitehealth.com',
        operatingHours: 'Mon-Sat: 7:00 AM - 8:00 PM, Sun: 9:00 AM - 5:00 PM',
        status: 'Active',
        servicesOffered: ['Executive Health Screening', 'Advanced Imaging', 'Cardiac Testing', 'Blood Work'],
        established: '2015',
        certifications: ['CAP', 'CLIA', 'ISO 15189', 'COLA']
    },
    {
        id: 12,
        name: 'Community Care Laboratory',
        address: '334 Neighborhood St, Philadelphia, PA 19101',
        phone: '215-555-1212',
        email: 'support@communitycare.com',
        operatingHours: 'Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 2:00 PM',
        status: 'Active',
        servicesOffered: ['Basic Blood Work', 'Urinalysis', 'Pregnancy Testing', 'STD Screening'],
        established: '2019',
        certifications: ['CLIA']
    },
    {
        id: 13,
        name: 'TechMed Laboratory',
        address: '445 Silicon Avenue, San Jose, CA 95101',
        phone: '408-555-1313',
        email: 'hello@techmedlab.com',
        operatingHours: 'Mon-Sun: 24/7',
        status: 'Active',
        servicesOffered: ['AI-Powered Diagnostics', 'Genomic Testing', 'Precision Medicine', 'Blood Work'],
        established: '2022',
        certifications: ['CAP', 'CLIA', 'ISO 15189']
    },
    {
        id: 14,
        name: 'Harmony Health Labs',
        address: '556 Wellness Circle, Nashville, TN 37201',
        phone: '615-555-1414',
        email: 'info@harmonyhealth.com',
        operatingHours: 'Mon-Fri: 7:00 AM - 7:00 PM, Sat-Sun: 8:00 AM - 4:00 PM',
        status: 'Active',
        servicesOffered: ['Blood Tests', 'Hormone Testing', 'Nutrition Analysis', 'Wellness Panels'],
        established: '2017',
        certifications: ['CAP', 'CLIA', 'ISO 15189']
    }
];

// Export for backward compatibility (other files use this)
export const laboratories = initialLaboratories;

// Lab Tests Catalog
export const labTests = [
    { id: 1, name: 'Complete Blood Count (CBC)', category: 'Hematology', price: 45, duration: '2-4 hours', sampleType: 'Blood', preparationRequired: false, description: 'Measures red blood cells, white blood cells, and platelets', normalRange: 'Age and gender specific' },
    { id: 2, name: 'Lipid Profile', category: 'Clinical Chemistry', price: 60, duration: '6-8 hours', sampleType: 'Blood', preparationRequired: true, description: 'Cholesterol, HDL, LDL, and triglycerides', normalRange: 'Total Cholesterol: <200 mg/dL' },
    { id: 3, name: 'Thyroid Function Test (TSH)', category: 'Endocrinology', price: 50, duration: '4-6 hours', sampleType: 'Blood', preparationRequired: false, description: 'Measures thyroid stimulating hormone', normalRange: '0.4-4.0 mIU/L' },
    { id: 4, name: 'Blood Glucose Fasting', category: 'Clinical Chemistry', price: 25, duration: '2 hours', sampleType: 'Blood', preparationRequired: true, description: 'Measures blood sugar levels after fasting', normalRange: '70-100 mg/dL' },
    { id: 5, name: 'HbA1c (Glycated Hemoglobin)', category: 'Clinical Chemistry', price: 55, duration: '4 hours', sampleType: 'Blood', preparationRequired: false, description: 'Average blood sugar over 3 months', normalRange: '<5.7%' },
    { id: 6, name: 'Liver Function Test (LFT)', category: 'Clinical Chemistry', price: 70, duration: '6-8 hours', sampleType: 'Blood', preparationRequired: false, description: 'Measures liver enzymes and bilirubin', normalRange: 'Enzyme specific' },
    { id: 7, name: 'Kidney Function Test (RFT)', category: 'Clinical Chemistry', price: 65, duration: '6 hours', sampleType: 'Blood', preparationRequired: false, description: 'Measures creatinine and BUN', normalRange: 'Creatinine: 0.7-1.3 mg/dL' },
    { id: 8, name: 'Urinalysis Complete', category: 'Urinalysis', price: 30, duration: '2 hours', sampleType: 'Urine', preparationRequired: false, description: 'Physical, chemical, and microscopic examination', normalRange: 'Parameter specific' },
    { id: 9, name: 'Vitamin D Test', category: 'Vitamins', price: 80, duration: '24 hours', sampleType: 'Blood', preparationRequired: false, description: 'Measures 25-hydroxyvitamin D', normalRange: '30-100 ng/mL' },
    { id: 10, name: 'COVID-19 RT-PCR', category: 'Molecular', price: 95, duration: '6-12 hours', sampleType: 'Nasal Swab', preparationRequired: false, description: 'Detects SARS-CoV-2 RNA', normalRange: 'Negative' }
];

// Patients
export const patients = [
    { id: 1, name: 'John Smith', age: 45, gender: 'Male', phone: '555-0101', email: 'john.smith@email.com', address: '123 Oak Street, New York, NY 10001' },
    { id: 2, name: 'Emily Johnson', age: 32, gender: 'Female', phone: '555-0102', email: 'emily.j@email.com', address: '456 Pine Avenue, Los Angeles, CA 90001' },
    { id: 3, name: 'Michael Davis', age: 58, gender: 'Male', phone: '555-0103', email: 'm.davis@email.com', address: '789 Maple Drive, Chicago, IL 60601' },
    { id: 4, name: 'Sarah Wilson', age: 28, gender: 'Female', phone: '555-0104', email: 'sarah.w@email.com', address: '321 Elm Street, Houston, TX 77001' },
    { id: 5, name: 'David Brown', age: 51, gender: 'Male', phone: '555-0105', email: 'd.brown@email.com', address: '654 Birch Lane, Phoenix, AZ 85001' }
];

// Staff (Lab Technicians and Phlebotomists)
export const staff = [
    // MedLab Diagnostics (Lab ID: 1)
    { id: 1, name: 'Dr. Robert Chen', role: StaffRole.LAB_TECHNICIAN, labId: 1, phone: '555-0201', email: 'r.chen@medlab.com', specialization: 'Clinical Chemistry', experience: '8 years', status: 'Active' },
    { id: 2, name: 'Dr. Lisa Martinez', role: StaffRole.LAB_TECHNICIAN, labId: 1, phone: '555-0202', email: 'l.martinez@medlab.com', specialization: 'Hematology', experience: '6 years', status: 'Active' },
    { id: 5, name: 'Alex Thompson', role: StaffRole.PHLEBOTOMIST, labId: 1, phone: '555-0301', email: 'a.thompson@medlab.com', certifications: ['CPT', 'PBT'], experience: '4 years', status: 'Online', available: true },
    { id: 6, name: 'Nina Patel', role: StaffRole.PHLEBOTOMIST, labId: 1, phone: '555-0302', email: 'n.patel@medlab.com', certifications: ['CPT'], experience: '3 years', status: 'Online', available: true },
    // HealthFirst Labs (Lab ID: 2)
    { id: 3, name: 'Dr. James Anderson', role: StaffRole.LAB_TECHNICIAN, labId: 2, phone: '555-0203', email: 'j.anderson@healthfirst.com', specialization: 'Microbiology', experience: '10 years', status: 'Active' },
    { id: 4, name: 'Dr. Maria Garcia', role: StaffRole.LAB_TECHNICIAN, labId: 2, phone: '555-0204', email: 'm.garcia@healthfirst.com', specialization: 'Immunology', experience: '5 years', status: 'Active' },
    { id: 7, name: 'Carlos Rodriguez', role: StaffRole.PHLEBOTOMIST, labId: 2, phone: '555-0303', email: 'c.rodriguez@healthfirst.com', certifications: ['CPT', 'PBT'], experience: '5 years', status: 'Offline', available: false },
    { id: 8, name: 'Sophia Lee', role: StaffRole.PHLEBOTOMIST, labId: 2, phone: '555-0304', email: 's.lee@healthfirst.com', certifications: ['CPT'], experience: '2 years', status: 'Online', available: true },
    // QuickTest Laboratory (Lab ID: 3)
    { id: 9, name: 'Dr. Michael Brown', role: StaffRole.LAB_TECHNICIAN, labId: 3, phone: '555-0305', email: 'm.brown@quicktest.com', specialization: 'Rapid Testing', experience: '4 years', status: 'Active' },
    { id: 10, name: 'Emma Davis', role: StaffRole.PHLEBOTOMIST, labId: 3, phone: '555-0306', email: 'e.davis@quicktest.com', certifications: ['CPT'], experience: '3 years', status: 'Online', available: true },
    // CityWide Diagnostics (Lab ID: 4)
    { id: 11, name: 'Dr. Sarah Wilson', role: StaffRole.LAB_TECHNICIAN, labId: 4, phone: '555-0307', email: 's.wilson@citywide.com', specialization: 'General Testing', experience: '7 years', status: 'Active' },
    { id: 12, name: 'Michael Johnson', role: StaffRole.PHLEBOTOMIST, labId: 4, phone: '555-0308', email: 'm.johnson@citywide.com', certifications: ['CPT', 'PBT'], experience: '5 years', status: 'Online', available: true },
    // Precision Lab Services (Lab ID: 5)
    { id: 13, name: 'Dr. David Taylor', role: StaffRole.LAB_TECHNICIAN, labId: 5, phone: '555-0309', email: 'd.taylor@precision.com', specialization: 'Genetic Testing', experience: '12 years', status: 'Active' },
    { id: 14, name: 'Jennifer White', role: StaffRole.PHLEBOTOMIST, labId: 5, phone: '555-0310', email: 'j.white@precision.com', certifications: ['CPT'], experience: '6 years', status: 'Online', available: true },
    // WellCare Laboratory (Lab ID: 6)
    { id: 15, name: 'Dr. Amanda Clark', role: StaffRole.LAB_TECHNICIAN, labId: 6, phone: '555-0311', email: 'a.clark@wellcare.com', specialization: 'Allergy Testing', experience: '9 years', status: 'Active' },
    { id: 16, name: 'Ryan Martinez', role: StaffRole.PHLEBOTOMIST, labId: 6, phone: '555-0312', email: 'r.martinez@wellcare.com', certifications: ['CPT', 'PBT'], experience: '4 years', status: 'Online', available: true },
    // MetroCare Labs (Lab ID: 7)
    { id: 17, name: 'Dr. Kevin Harris', role: StaffRole.LAB_TECHNICIAN, labId: 7, phone: '555-0313', email: 'k.harris@metrocare.com', specialization: 'Emergency Testing', experience: '8 years', status: 'Active' },
    { id: 18, name: 'Jessica Thompson', role: StaffRole.PHLEBOTOMIST, labId: 7, phone: '555-0314', email: 'j.thompson@metrocare.com', certifications: ['CPT'], experience: '3 years', status: 'Online', available: true },
    // Advanced Diagnostics Center (Lab ID: 8)
    { id: 19, name: 'Dr. Brian Robinson', role: StaffRole.LAB_TECHNICIAN, labId: 8, phone: '555-0315', email: 'b.robinson@advanced.com', specialization: 'Molecular Diagnostics', experience: '15 years', status: 'Active' },
    { id: 20, name: 'Laura Anderson', role: StaffRole.PHLEBOTOMIST, labId: 8, phone: '555-0316', email: 'l.anderson@advanced.com', certifications: ['CPT', 'PBT'], experience: '7 years', status: 'Online', available: true },
    // RapidResults Laboratory (Lab ID: 9)
    { id: 21, name: 'Dr. Christopher Lee', role: StaffRole.LAB_TECHNICIAN, labId: 9, phone: '555-0317', email: 'c.lee@rapidresults.com', specialization: 'Fast Track Testing', experience: '5 years', status: 'Active' },
    { id: 22, name: 'Michelle Garcia', role: StaffRole.PHLEBOTOMIST, labId: 9, phone: '555-0318', email: 'm.garcia@rapidresults.com', certifications: ['CPT'], experience: '4 years', status: 'Online', available: true },
    // Sunrise Medical Labs (Lab ID: 10)
    { id: 23, name: 'Dr. Patricia Miller', role: StaffRole.LAB_TECHNICIAN, labId: 10, phone: '555-0319', email: 'p.miller@sunrise.com', specialization: 'Wellness Testing', experience: '10 years', status: 'Active' },
    { id: 24, name: 'Daniel Brown', role: StaffRole.PHLEBOTOMIST, labId: 10, phone: '555-0320', email: 'd.brown@sunrise.com', certifications: ['CPT', 'PBT'], experience: '6 years', status: 'Online', available: true }
];

// Orders
export const orders = [
    {
        id: 'ORD-2024-001',
        patientId: 1,
        labId: 1,
        tests: [1, 2, 3],
        status: OrderStatus.RECEIVED,
        orderDate: '2024-10-10',
        priority: 'Routine',
        totalAmount: 155,
        phlebotomistId: null,
        technicianId: null,
        notes: 'Patient prefers morning collection',
        collectionAddress: '123 Oak Street, New York, NY 10001'
    },
    {
        id: 'ORD-2024-002',
        patientId: 2,
        labId: 1,
        tests: [4, 5],
        status: OrderStatus.ASSIGNED,
        orderDate: '2024-10-09',
        assignedDate: '2024-10-09',
        priority: 'Urgent',
        totalAmount: 80,
        phlebotomistId: 5,
        technicianId: null,
        notes: 'Fasting required',
        collectionAddress: '456 Pine Avenue, Los Angeles, CA 90001'
    },
    {
        id: 'ORD-2024-003',
        patientId: 3,
        labId: 2,
        tests: [6, 7],
        status: OrderStatus.IN_PROGRESS,
        orderDate: '2024-10-08',
        assignedDate: '2024-10-08',
        collectionStarted: '2024-10-08',
        priority: 'Routine',
        totalAmount: 135,
        phlebotomistId: 8,
        technicianId: null,
        notes: 'Patient has difficult veins',
        collectionAddress: '789 Maple Drive, Chicago, IL 60601'
    },
    {
        id: 'ORD-2024-004',
        patientId: 4,
        labId: 2,
        tests: [8, 9],
        status: OrderStatus.TESTING,
        orderDate: '2024-10-07',
        assignedDate: '2024-10-07',
        collectionCompleted: '2024-10-07',
        testingStarted: '2024-10-07',
        priority: 'Routine',
        totalAmount: 110,
        phlebotomistId: 8,
        technicianId: 4,
        notes: 'Sample collected successfully',
        collectionAddress: '321 Elm Street, Houston, TX 77001'
    },
    {
        id: 'ORD-2024-005',
        patientId: 5,
        labId: 1,
        tests: [10],
        status: OrderStatus.READY,
        orderDate: '2024-10-06',
        assignedDate: '2024-10-06',
        collectionCompleted: '2024-10-06',
        testingCompleted: '2024-10-07',
        priority: 'Urgent',
        totalAmount: 95,
        phlebotomistId: 6,
        technicianId: 1,
        reportId: 'RPT-001',
        notes: 'Results ready for delivery',
        collectionAddress: '654 Birch Lane, Phoenix, AZ 85001'
    },
    {
        id: 'ORD-2024-006',
        patientId: 1,
        labId: 1,
        tests: [1],
        status: OrderStatus.COMPLETED,
        orderDate: '2024-10-05',
        assignedDate: '2024-10-05',
        collectionCompleted: '2024-10-05',
        testingCompleted: '2024-10-06',
        completedDate: '2024-10-06',
        priority: 'Routine',
        totalAmount: 45,
        phlebotomistId: 5,
        technicianId: 2,
        reportId: 'RPT-002',
        notes: 'Report sent to patient',
        collectionAddress: '123 Oak Street, New York, NY 10001'
    },
    // QuickTest Laboratory (Lab ID: 3)
    {
        id: 'ORD-2024-007',
        patientId: 2,
        labId: 3,
        tests: [10],
        status: OrderStatus.COMPLETED,
        orderDate: '2024-10-04',
        assignedDate: '2024-10-04',
        collectionCompleted: '2024-10-04',
        testingCompleted: '2024-10-05',
        completedDate: '2024-10-05',
        priority: 'Urgent',
        totalAmount: 50,
        phlebotomistId: 10,
        technicianId: 9,
        reportId: 'RPT-006',
        notes: 'Rapid COVID test completed',
        collectionAddress: '890 Quick Street, Chicago, IL 60601'
    },
    {
        id: 'ORD-2024-008',
        patientId: 3,
        labId: 3,
        tests: [11],
        status: OrderStatus.READY,
        orderDate: '2024-10-03',
        assignedDate: '2024-10-03',
        collectionCompleted: '2024-10-03',
        testingCompleted: '2024-10-04',
        priority: 'Routine',
        totalAmount: 75,
        phlebotomistId: 10,
        technicianId: 9,
        reportId: 'RPT-007',
        notes: 'Drug screening results ready',
        collectionAddress: '321 Test Lane, Chicago, IL 60602'
    },
    // CityWide Diagnostics (Lab ID: 4)
    {
        id: 'ORD-2024-009',
        patientId: 4,
        labId: 4,
        tests: [1, 2],
        status: OrderStatus.TESTING,
        orderDate: '2024-10-02',
        assignedDate: '2024-10-02',
        collectionCompleted: '2024-10-02',
        testingStarted: '2024-10-03',
        priority: 'Routine',
        totalAmount: 85,
        phlebotomistId: 12,
        technicianId: 11,
        reportId: 'RPT-008',
        notes: 'CBC testing in progress',
        collectionAddress: '456 City Ave, Miami, FL 33101'
    },
    {
        id: 'ORD-2024-010',
        patientId: 5,
        labId: 4,
        tests: [12],
        status: OrderStatus.IN_PROGRESS,
        orderDate: '2024-10-01',
        assignedDate: '2024-10-01',
        collectionStarted: '2024-10-02',
        priority: 'Urgent',
        totalAmount: 120,
        phlebotomistId: 12,
        technicianId: null,
        notes: 'ECG test scheduled',
        collectionAddress: '789 Health Plaza, Miami, FL 33102'
    },
    // Precision Lab Services (Lab ID: 5)
    {
        id: 'ORD-2024-011',
        patientId: 1,
        labId: 5,
        tests: [13],
        status: OrderStatus.READY,
        orderDate: '2024-09-30',
        assignedDate: '2024-09-30',
        collectionCompleted: '2024-10-01',
        testingCompleted: '2024-10-02',
        priority: 'Routine',
        totalAmount: 250,
        phlebotomistId: 14,
        technicianId: 13,
        reportId: 'RPT-010',
        notes: 'Genetic analysis completed',
        collectionAddress: '123 Science Dr, Boston, MA 02101'
    },
    {
        id: 'ORD-2024-012',
        patientId: 2,
        labId: 5,
        tests: [14],
        status: OrderStatus.COMPLETED,
        orderDate: '2024-09-29',
        assignedDate: '2024-09-29',
        collectionCompleted: '2024-09-29',
        testingCompleted: '2024-09-30',
        completedDate: '2024-09-30',
        priority: 'Urgent',
        totalAmount: 180,
        phlebotomistId: 14,
        technicianId: 13,
        reportId: 'RPT-011',
        notes: 'Toxicology screening delivered',
        collectionAddress: '456 Lab Way, Boston, MA 02102'
    },
    // WellCare Laboratory (Lab ID: 6)
    {
        id: 'ORD-2024-013',
        patientId: 3,
        labId: 6,
        tests: [15],
        status: OrderStatus.READY,
        orderDate: '2024-09-28',
        assignedDate: '2024-09-28',
        collectionCompleted: '2024-09-29',
        testingCompleted: '2024-09-30',
        priority: 'Routine',
        totalAmount: 95,
        phlebotomistId: 16,
        technicianId: 15,
        reportId: 'RPT-012',
        notes: 'Allergy panel results ready',
        collectionAddress: '789 Care Street, Seattle, WA 98101'
    },
    {
        id: 'ORD-2024-014',
        patientId: 4,
        labId: 6,
        tests: [16],
        status: OrderStatus.COMPLETED,
        orderDate: '2024-09-27',
        assignedDate: '2024-09-27',
        collectionCompleted: '2024-09-27',
        testingCompleted: '2024-09-28',
        completedDate: '2024-09-28',
        priority: 'Routine',
        totalAmount: 110,
        phlebotomistId: 16,
        technicianId: 15,
        reportId: 'RPT-013',
        notes: 'Hormone testing completed',
        collectionAddress: '321 Wellness Ave, Seattle, WA 98102'
    },
    // MetroCare Labs (Lab ID: 7)
    {
        id: 'ORD-2024-015',
        patientId: 5,
        labId: 7,
        tests: [1, 10],
        status: OrderStatus.READY,
        orderDate: '2024-09-26',
        assignedDate: '2024-09-26',
        collectionCompleted: '2024-09-26',
        testingCompleted: '2024-09-27',
        priority: 'Urgent',
        totalAmount: 100,
        phlebotomistId: 18,
        technicianId: 17,
        reportId: 'RPT-014',
        notes: 'Emergency panel ready',
        collectionAddress: '890 Metro Blvd, Atlanta, GA 30301'
    },
    {
        id: 'ORD-2024-016',
        patientId: 1,
        labId: 7,
        tests: [17],
        status: OrderStatus.IN_PROGRESS,
        orderDate: '2024-09-25',
        assignedDate: '2024-09-25',
        collectionStarted: '2024-09-26',
        priority: 'Routine',
        totalAmount: 85,
        phlebotomistId: 18,
        technicianId: 17,
        notes: 'STD screening in progress',
        collectionAddress: '456 Downtown St, Atlanta, GA 30302'
    },
    // Advanced Diagnostics Center (Lab ID: 8)
    {
        id: 'ORD-2024-017',
        patientId: 2,
        labId: 8,
        tests: [18],
        status: OrderStatus.READY,
        orderDate: '2024-09-24',
        assignedDate: '2024-09-24',
        collectionCompleted: '2024-09-25',
        testingCompleted: '2024-09-26',
        priority: 'Routine',
        totalAmount: 320,
        phlebotomistId: 20,
        technicianId: 19,
        reportId: 'RPT-016',
        notes: 'Molecular testing complete',
        collectionAddress: '123 Innovation Blvd, Austin, TX 78701'
    },
    {
        id: 'ORD-2024-018',
        patientId: 3,
        labId: 8,
        tests: [19],
        status: OrderStatus.COMPLETED,
        orderDate: '2024-09-23',
        assignedDate: '2024-09-23',
        collectionCompleted: '2024-09-23',
        testingCompleted: '2024-09-24',
        completedDate: '2024-09-24',
        priority: 'Urgent',
        totalAmount: 280,
        phlebotomistId: 20,
        technicianId: 19,
        reportId: 'RPT-017',
        notes: 'Cancer screening delivered',
        collectionAddress: '456 Advanced Way, Austin, TX 78702'
    },
    // RapidResults Laboratory (Lab ID: 9)
    {
        id: 'ORD-2024-019',
        patientId: 4,
        labId: 9,
        tests: [10],
        status: OrderStatus.READY,
        orderDate: '2024-09-22',
        assignedDate: '2024-09-22',
        collectionCompleted: '2024-09-22',
        testingCompleted: '2024-09-23',
        priority: 'Urgent',
        totalAmount: 55,
        phlebotomistId: 22,
        technicianId: 21,
        reportId: 'RPT-018',
        notes: 'Fast COVID test ready',
        collectionAddress: '789 Express Ln, Denver, CO 80201'
    },
    {
        id: 'ORD-2024-020',
        patientId: 5,
        labId: 9,
        tests: [20],
        status: OrderStatus.COMPLETED,
        orderDate: '2024-09-21',
        assignedDate: '2024-09-21',
        collectionCompleted: '2024-09-21',
        testingCompleted: '2024-09-22',
        completedDate: '2024-09-22',
        priority: 'Routine',
        totalAmount: 45,
        phlebotomistId: 22,
        technicianId: 21,
        reportId: 'RPT-019',
        notes: 'Flu test delivered',
        collectionAddress: '321 Rapid St, Denver, CO 80202'
    },
    // Sunrise Medical Labs (Lab ID: 10)
    {
        id: 'ORD-2024-021',
        patientId: 1,
        labId: 10,
        tests: [1, 2],
        status: OrderStatus.READY,
        orderDate: '2024-09-20',
        assignedDate: '2024-09-20',
        collectionCompleted: '2024-09-21',
        testingCompleted: '2024-09-22',
        priority: 'Routine',
        totalAmount: 90,
        phlebotomistId: 24,
        technicianId: 23,
        reportId: 'RPT-020',
        notes: 'Wellness panel ready',
        collectionAddress: '123 Morning View, Portland, OR 97201'
    },
    {
        id: 'ORD-2024-022',
        patientId: 2,
        labId: 10,
        tests: [21],
        status: OrderStatus.COMPLETED,
        orderDate: '2024-09-19',
        assignedDate: '2024-09-19',
        collectionCompleted: '2024-09-19',
        testingCompleted: '2024-09-20',
        completedDate: '2024-09-20',
        priority: 'Routine',
        totalAmount: 65,
        phlebotomistId: 24,
        technicianId: 23,
        reportId: 'RPT-021',
        notes: 'Vitamin test delivered',
        collectionAddress: '456 Sunrise Blvd, Portland, OR 97202'
    },
    {
        id: 'ORD-2024-023',
        patientId: 3,
        labId: 10,
        tests: [3],
        status: OrderStatus.TESTING,
        orderDate: '2024-09-18',
        assignedDate: '2024-09-18',
        collectionCompleted: '2024-09-18',
        testingStarted: '2024-09-19',
        priority: 'Routine',
        totalAmount: 50,
        phlebotomistId: 24,
        technicianId: 23,
        notes: 'Urinalysis in testing',
        collectionAddress: '789 Medical Dr, Portland, OR 97203'
    }
];

// Reports
export const reports = [
    // MedLab Diagnostics (Lab ID: 1)
    {
        id: 'RPT-001',
        orderId: 'ORD-2024-005',
        patientId: 5,
        labId: 1,
        testIds: [10],
        reportDate: '2024-10-07',
        technicianId: 1,
        status: 'Ready',
        findings: 'Negative for SARS-CoV-2',
        fileName: 'covid_report_ORD-2024-005.pdf',
        reportUrl: '#'
    },
    {
        id: 'RPT-002',
        orderId: 'ORD-2024-006',
        patientId: 1,
        labId: 1,
        testIds: [1],
        reportDate: '2024-10-06',
        technicianId: 2,
        status: 'Delivered',
        findings: 'All values within normal range',
        fileName: 'cbc_report_ORD-2024-006.pdf',
        reportUrl: '#'
    },
    {
        id: 'RPT-003',
        orderId: 'ORD-2024-001',
        patientId: 1,
        labId: 1,
        testIds: [1, 2, 3],
        reportDate: '2024-10-11',
        technicianId: 1,
        status: 'In Progress',
        findings: 'Preliminary results available',
        fileName: 'comprehensive_panel_ORD-2024-001.pdf',
        reportUrl: '#'
    },

    // HealthFirst Labs (Lab ID: 2)
    {
        id: 'RPT-004',
        orderId: 'ORD-2024-003',
        patientId: 3,
        labId: 2,
        testIds: [6, 7],
        reportDate: '2024-10-09',
        technicianId: 4,
        status: 'Ready',
        findings: 'Cholesterol slightly elevated, recommend dietary changes',
        fileName: 'lipid_panel_ORD-2024-003.pdf',
        reportUrl: '#'
    },
    {
        id: 'RPT-005',
        orderId: 'ORD-2024-004',
        patientId: 4,
        labId: 2,
        testIds: [8, 9],
        reportDate: '2024-10-08',
        technicianId: 4,
        status: 'Delivered',
        findings: 'Blood sugar levels normal, thyroid function optimal',
        fileName: 'metabolic_report_ORD-2024-004.pdf',
        reportUrl: '#'
    },

    // QuickTest Laboratory (Lab ID: 3)
    {
        id: 'RPT-006',
        orderId: 'ORD-2024-007',
        patientId: 2,
        labId: 3,
        testIds: [10],
        reportDate: '2024-10-10',
        technicianId: 7,
        status: 'Ready',
        findings: 'COVID-19: Negative',
        fileName: 'covid_rapid_ORD-2024-007.pdf',
        reportUrl: '#'
    },
    {
        id: 'RPT-007',
        orderId: 'ORD-2024-008',
        patientId: 3,
        labId: 3,
        testIds: [11],
        reportDate: '2024-10-09',
        technicianId: 7,
        status: 'Delivered',
        findings: 'Drug screening: All negative',
        fileName: 'drug_screen_ORD-2024-008.pdf',
        reportUrl: '#'
    },

    // CityWide Diagnostics (Lab ID: 4)
    {
        id: 'RPT-008',
        orderId: 'ORD-2024-009',
        patientId: 4,
        labId: 4,
        testIds: [1, 2],
        reportDate: '2024-10-08',
        technicianId: 10,
        status: 'Ready',
        findings: 'Complete blood count within normal limits',
        fileName: 'cbc_basic_ORD-2024-009.pdf',
        reportUrl: '#'
    },
    {
        id: 'RPT-009',
        orderId: 'ORD-2024-010',
        patientId: 5,
        labId: 4,
        testIds: [12],
        reportDate: '2024-10-07',
        technicianId: 10,
        status: 'In Progress',
        findings: 'ECG analysis in progress',
        fileName: 'ecg_report_ORD-2024-010.pdf',
        reportUrl: '#'
    },

    // Precision Lab Services (Lab ID: 5)
    {
        id: 'RPT-010',
        orderId: 'ORD-2024-011',
        patientId: 1,
        labId: 5,
        testIds: [13],
        reportDate: '2024-10-06',
        technicianId: 13,
        status: 'Ready',
        findings: 'Genetic markers analyzed - no significant mutations detected',
        fileName: 'genetic_analysis_ORD-2024-011.pdf',
        reportUrl: '#'
    },
    {
        id: 'RPT-011',
        orderId: 'ORD-2024-012',
        patientId: 2,
        labId: 5,
        testIds: [14],
        reportDate: '2024-10-05',
        technicianId: 13,
        status: 'Delivered',
        findings: 'Toxicology screen: No toxic substances detected',
        fileName: 'toxicology_ORD-2024-012.pdf',
        reportUrl: '#'
    },

    // WellCare Laboratory (Lab ID: 6)
    {
        id: 'RPT-012',
        orderId: 'ORD-2024-013',
        patientId: 3,
        labId: 6,
        testIds: [15],
        reportDate: '2024-10-04',
        technicianId: 16,
        status: 'Ready',
        findings: 'Allergy panel: Positive for dust mites and pollen',
        fileName: 'allergy_test_ORD-2024-013.pdf',
        reportUrl: '#'
    },
    {
        id: 'RPT-013',
        orderId: 'ORD-2024-014',
        patientId: 4,
        labId: 6,
        testIds: [16],
        reportDate: '2024-10-03',
        technicianId: 16,
        status: 'Delivered',
        findings: 'Hormone levels balanced, no abnormalities detected',
        fileName: 'hormone_panel_ORD-2024-014.pdf',
        reportUrl: '#'
    },

    // MetroCare Labs (Lab ID: 7)
    {
        id: 'RPT-014',
        orderId: 'ORD-2024-015',
        patientId: 5,
        labId: 7,
        testIds: [1, 10],
        reportDate: '2024-10-02',
        technicianId: 19,
        status: 'Ready',
        findings: 'Emergency panel complete - all values normal',
        fileName: 'emergency_panel_ORD-2024-015.pdf',
        reportUrl: '#'
    },
    {
        id: 'RPT-015',
        orderId: 'ORD-2024-016',
        patientId: 1,
        labId: 7,
        testIds: [17],
        reportDate: '2024-10-01',
        technicianId: 19,
        status: 'In Progress',
        findings: 'STD screening in progress',
        fileName: 'std_screen_ORD-2024-016.pdf',
        reportUrl: '#'
    },

    // Advanced Diagnostics Center (Lab ID: 8)
    {
        id: 'RPT-016',
        orderId: 'ORD-2024-017',
        patientId: 2,
        labId: 8,
        testIds: [18],
        reportDate: '2024-09-30',
        technicianId: 22,
        status: 'Ready',
        findings: 'Molecular testing: No pathogenic variants detected',
        fileName: 'molecular_test_ORD-2024-017.pdf',
        reportUrl: '#'
    },
    {
        id: 'RPT-017',
        orderId: 'ORD-2024-018',
        patientId: 3,
        labId: 8,
        testIds: [19],
        reportDate: '2024-09-29',
        technicianId: 22,
        status: 'Delivered',
        findings: 'Cancer screening markers within normal range',
        fileName: 'cancer_screening_ORD-2024-018.pdf',
        reportUrl: '#'
    },

    // RapidResults Laboratory (Lab ID: 9)
    {
        id: 'RPT-018',
        orderId: 'ORD-2024-019',
        patientId: 4,
        labId: 9,
        testIds: [10],
        reportDate: '2024-09-28',
        technicianId: 25,
        status: 'Ready',
        findings: 'Fast track COVID-19: Negative result',
        fileName: 'rapid_covid_ORD-2024-019.pdf',
        reportUrl: '#'
    },
    {
        id: 'RPT-019',
        orderId: 'ORD-2024-020',
        patientId: 5,
        labId: 9,
        testIds: [20],
        reportDate: '2024-09-27',
        technicianId: 25,
        status: 'Delivered',
        findings: 'Influenza test: Negative for flu A and B',
        fileName: 'flu_test_ORD-2024-020.pdf',
        reportUrl: '#'
    },

    // Sunrise Medical Labs (Lab ID: 10)
    {
        id: 'RPT-020',
        orderId: 'ORD-2024-021',
        patientId: 1,
        labId: 10,
        testIds: [1, 2],
        reportDate: '2024-09-26',
        technicianId: 28,
        status: 'Ready',
        findings: 'Wellness screening: All parameters normal',
        fileName: 'wellness_panel_ORD-2024-021.pdf',
        reportUrl: '#'
    },
    {
        id: 'RPT-021',
        orderId: 'ORD-2024-022',
        patientId: 2,
        labId: 10,
        testIds: [21],
        reportDate: '2024-09-25',
        technicianId: 28,
        status: 'Delivered',
        findings: 'Vitamin D levels low - supplementation recommended',
        fileName: 'vitamin_test_ORD-2024-022.pdf',
        reportUrl: '#'
    },
    {
        id: 'RPT-022',
        orderId: 'ORD-2024-023',
        patientId: 3,
        labId: 10,
        testIds: [3],
        reportDate: '2024-09-24',
        technicianId: 28,
        status: 'In Progress',
        findings: 'Urinalysis in final review',
        fileName: 'urinalysis_ORD-2024-023.pdf',
        reportUrl: '#'
    }
];

// Payments
export const payments = [
    { id: 1, orderId: 'ORD-2024-001', patientId: 1, labId: 1, amount: 155, status: PaymentStatus.PENDING, paymentDate: null, paymentMethod: null, transactionId: null },
    { id: 2, orderId: 'ORD-2024-002', patientId: 2, labId: 1, amount: 80, status: PaymentStatus.PAID, paymentDate: '2024-10-09', paymentMethod: 'Credit Card', transactionId: 'TXN-20241009-001' },
    { id: 3, orderId: 'ORD-2024-003', patientId: 3, labId: 2, amount: 135, status: PaymentStatus.PROCESSING, paymentDate: '2024-10-08', paymentMethod: 'Insurance', transactionId: 'TXN-20241008-001' },
    { id: 4, orderId: 'ORD-2024-004', patientId: 4, labId: 2, amount: 110, status: PaymentStatus.PAID, paymentDate: '2024-10-07', paymentMethod: 'Debit Card', transactionId: 'TXN-20241007-001' },
    { id: 5, orderId: 'ORD-2024-005', patientId: 5, labId: 1, amount: 95, status: PaymentStatus.PAID, paymentDate: '2024-10-06', paymentMethod: 'Cash', transactionId: 'TXN-20241006-001' },
    { id: 6, orderId: 'ORD-2024-006', patientId: 1, labId: 1, amount: 45, status: PaymentStatus.PAID, paymentDate: '2024-10-05', paymentMethod: 'UPI', transactionId: 'TXN-20241005-001' },
    { id: 7, orderId: 'ORD-2024-007', patientId: 2, labId: 3, amount: 50, status: PaymentStatus.PAID, paymentDate: '2024-10-04', paymentMethod: 'Credit Card', transactionId: 'TXN-20241004-001' },
    { id: 8, orderId: 'ORD-2024-008', patientId: 3, labId: 3, amount: 75, status: PaymentStatus.PAID, paymentDate: '2024-10-03', paymentMethod: 'Debit Card', transactionId: 'TXN-20241003-001' },
    { id: 9, orderId: 'ORD-2024-009', patientId: 4, labId: 4, amount: 85, status: PaymentStatus.PROCESSING, paymentDate: '2024-10-02', paymentMethod: 'Insurance', transactionId: 'TXN-20241002-001' },
    { id: 10, orderId: 'ORD-2024-010', patientId: 5, labId: 4, amount: 120, status: PaymentStatus.PENDING, paymentDate: null, paymentMethod: null, transactionId: null },
    { id: 11, orderId: 'ORD-2024-011', patientId: 1, labId: 5, amount: 250, status: PaymentStatus.PAID, paymentDate: '2024-09-30', paymentMethod: 'Credit Card', transactionId: 'TXN-20240930-001' },
    { id: 12, orderId: 'ORD-2024-012', patientId: 2, labId: 5, amount: 180, status: PaymentStatus.PAID, paymentDate: '2024-09-29', paymentMethod: 'Insurance', transactionId: 'TXN-20240929-001' },
    { id: 13, orderId: 'ORD-2024-013', patientId: 3, labId: 6, amount: 95, status: PaymentStatus.PAID, paymentDate: '2024-09-28', paymentMethod: 'Debit Card', transactionId: 'TXN-20240928-001' },
    { id: 14, orderId: 'ORD-2024-014', patientId: 4, labId: 6, amount: 110, status: PaymentStatus.PAID, paymentDate: '2024-09-27', paymentMethod: 'Cash', transactionId: 'TXN-20240927-001' },
    { id: 15, orderId: 'ORD-2024-015', patientId: 5, labId: 7, amount: 100, status: PaymentStatus.PAID, paymentDate: '2024-09-26', paymentMethod: 'UPI', transactionId: 'TXN-20240926-001' },
    { id: 16, orderId: 'ORD-2024-016', patientId: 1, labId: 7, amount: 85, status: PaymentStatus.PROCESSING, paymentDate: '2024-09-25', paymentMethod: 'Credit Card', transactionId: 'TXN-20240925-001' },
    { id: 17, orderId: 'ORD-2024-017', patientId: 2, labId: 8, amount: 320, status: PaymentStatus.PAID, paymentDate: '2024-09-24', paymentMethod: 'Insurance', transactionId: 'TXN-20240924-001' },
    { id: 18, orderId: 'ORD-2024-018', patientId: 3, labId: 8, amount: 280, status: PaymentStatus.PAID, paymentDate: '2024-09-23', paymentMethod: 'Credit Card', transactionId: 'TXN-20240923-001' },
    { id: 19, orderId: 'ORD-2024-019', patientId: 4, labId: 9, amount: 55, status: PaymentStatus.PAID, paymentDate: '2024-09-22', paymentMethod: 'Debit Card', transactionId: 'TXN-20240922-001' },
    { id: 20, orderId: 'ORD-2024-020', patientId: 5, labId: 9, amount: 45, status: PaymentStatus.PAID, paymentDate: '2024-09-21', paymentMethod: 'Cash', transactionId: 'TXN-20240921-001' },
    { id: 21, orderId: 'ORD-2024-021', patientId: 1, labId: 10, amount: 90, status: PaymentStatus.PAID, paymentDate: '2024-09-20', paymentMethod: 'UPI', transactionId: 'TXN-20240920-001' },
    { id: 22, orderId: 'ORD-2024-022', patientId: 2, labId: 10, amount: 65, status: PaymentStatus.PAID, paymentDate: '2024-09-19', paymentMethod: 'Credit Card', transactionId: 'TXN-20240919-001' },
    { id: 23, orderId: 'ORD-2024-023', patientId: 3, labId: 10, amount: 50, status: PaymentStatus.PROCESSING, paymentDate: '2024-09-18', paymentMethod: 'Insurance', transactionId: 'TXN-20240918-001' }
];

// Messages/Communications
export const messages = [
    // MedLab Diagnostics (Lab ID: 1)
    { id: 1, from: 'Dr. Robert Chen', to: 'Alex Thompson', labId: 1, subject: 'Sample Collection Update', message: 'Please ensure fasting samples are collected before 10 AM for optimal results.', date: '2024-10-10', time: '09:30 AM', read: false, priority: 'Normal' },
    { id: 2, from: 'Admin', to: 'All Staff', labId: 1, subject: 'New Protocol Update', message: 'Updated COVID-19 testing protocols are now available in the portal. Please review before tomorrow.', date: '2024-10-09', time: '02:15 PM', read: true, priority: 'High' },
    { id: 3, from: 'Dr. Lisa Martinez', to: 'Nina Patel', labId: 1, subject: 'Urgent Sample', message: 'ORD-2024-002 marked as urgent, please prioritize this collection.', date: '2024-10-09', time: '11:45 AM', read: true, priority: 'Urgent' },
    { id: 4, from: 'Alex Thompson', to: 'Dr. Robert Chen', labId: 1, subject: 'Sample Collected', message: 'Successfully collected sample for ORD-2024-001. Patient was cooperative.', date: '2024-10-08', time: '08:20 AM', read: true, priority: 'Normal' },
    { id: 5, from: 'Admin', to: 'All Staff', labId: 1, subject: 'Maintenance Schedule', message: 'Lab equipment maintenance scheduled for Saturday 8 AM - 12 PM. Please plan accordingly.', date: '2024-10-07', time: '04:00 PM', read: true, priority: 'Normal' },

    // HealthFirst Labs (Lab ID: 2)
    { id: 6, from: 'Dr. James Anderson', to: 'Sophia Lee', labId: 2, subject: 'Test Results Ready', message: 'Microbiology results for ORD-2024-004 are complete. Please notify the patient.', date: '2024-10-09', time: '03:30 PM', read: false, priority: 'Normal' },
    { id: 7, from: 'Dr. Maria Garcia', to: 'All Staff', labId: 2, subject: 'Quality Control', message: 'Monthly quality control checks scheduled for tomorrow morning. All technicians must attend.', date: '2024-10-08', time: '01:45 PM', read: true, priority: 'High' },
    { id: 8, from: 'Carlos Rodriguez', to: 'Dr. James Anderson', labId: 2, subject: 'Collection Issue', message: 'Patient for ORD-2024-003 had difficult veins. May need second attempt.', date: '2024-10-08', time: '10:15 AM', read: true, priority: 'Normal' },
    { id: 9, from: 'Admin', to: 'All Staff', labId: 2, subject: 'New Equipment', message: 'New immunology testing equipment arrives next week. Training sessions will be scheduled.', date: '2024-10-06', time: '09:00 AM', read: true, priority: 'Normal' },

    // QuickTest Laboratory (Lab ID: 3)
    { id: 10, from: 'Dr. Michael Brown', to: 'Emma Davis', labId: 3, subject: 'Rapid Test Priority', message: 'ORD-2024-007 is urgent COVID test. Please expedite collection and processing.', date: '2024-10-04', time: '08:00 AM', read: true, priority: 'Urgent' },
    { id: 11, from: 'Emma Davis', to: 'Dr. Michael Brown', labId: 3, subject: 'Collection Complete', message: 'Rapid COVID sample collected and sent to lab for processing.', date: '2024-10-04', time: '09:30 AM', read: true, priority: 'Normal' },
    { id: 12, from: 'Admin', to: 'All Staff', labId: 3, subject: 'Weekend Coverage', message: 'Weekend shift coverage needed for Saturday. Please confirm availability.', date: '2024-10-03', time: '05:00 PM', read: true, priority: 'Normal' },

    // CityWide Diagnostics (Lab ID: 4)
    { id: 13, from: 'Dr. Sarah Wilson', to: 'Michael Johnson', labId: 4, subject: 'Test Instructions', message: 'Patient for ORD-2024-009 requires special handling for CBC test. Check protocol notes.', date: '2024-10-02', time: '02:20 PM', read: false, priority: 'High' },
    { id: 14, from: 'Michael Johnson', to: 'Dr. Sarah Wilson', labId: 4, subject: 'Sample Status', message: 'ORD-2024-010 sample collected successfully. ECG test scheduled for processing.', date: '2024-10-02', time: '11:00 AM', read: true, priority: 'Normal' },
    { id: 15, from: 'Admin', to: 'All Staff', labId: 4, subject: 'Safety Training', message: 'Mandatory safety training session scheduled for Friday 2 PM. Attendance required.', date: '2024-09-30', time: '10:00 AM', read: true, priority: 'High' },

    // Precision Lab Services (Lab ID: 5)
    { id: 16, from: 'Dr. David Taylor', to: 'Jennifer White', labId: 5, subject: 'Genetic Analysis Update', message: 'ORD-2024-011 genetic analysis complete. Results are ready for review.', date: '2024-10-02', time: '04:15 PM', read: false, priority: 'Normal' },
    { id: 17, from: 'Jennifer White', to: 'Dr. David Taylor', labId: 5, subject: 'Sample Collection', message: 'Collected sample for genetic testing. Patient consented to all procedures.', date: '2024-10-01', time: '09:45 AM', read: true, priority: 'Normal' },
    { id: 18, from: 'Admin', to: 'All Staff', labId: 5, subject: 'Research Protocol', message: 'New research protocol approved for genetic testing. Review guidelines before processing.', date: '2024-09-28', time: '03:30 PM', read: true, priority: 'High' },

    // WellCare Laboratory (Lab ID: 6)
    { id: 19, from: 'Dr. Amanda Clark', to: 'Ryan Martinez', labId: 6, subject: 'Allergy Test Results', message: 'ORD-2024-013 allergy panel complete. Patient shows sensitivity to multiple allergens.', date: '2024-09-30', time: '01:50 PM', read: false, priority: 'Normal' },
    { id: 20, from: 'Ryan Martinez', to: 'Dr. Amanda Clark', labId: 6, subject: 'Patient Follow-up', message: 'ORD-2024-014 hormone test sample collected. Patient requests expedited results.', date: '2024-09-27', time: '10:30 AM', read: true, priority: 'High' },
    { id: 21, from: 'Admin', to: 'All Staff', labId: 6, subject: 'Wellness Initiative', message: 'New wellness testing packages available. Marketing materials updated in portal.', date: '2024-09-25', time: '02:00 PM', read: true, priority: 'Normal' },

    // MetroCare Labs (Lab ID: 7)
    { id: 22, from: 'Dr. Kevin Harris', to: 'Jessica Thompson', labId: 7, subject: 'Emergency Panel', message: 'ORD-2024-015 is emergency panel - immediate collection and processing required.', date: '2024-09-26', time: '07:30 AM', read: true, priority: 'Urgent' },
    { id: 23, from: 'Jessica Thompson', to: 'Dr. Kevin Harris', labId: 7, subject: 'Collection Complete', message: 'Emergency panel samples collected and sent to lab. ETA 2 hours for results.', date: '2024-09-26', time: '08:15 AM', read: true, priority: 'Urgent' },
    { id: 24, from: 'Admin', to: 'All Staff', labId: 7, subject: 'Emergency Protocol', message: 'Updated emergency testing protocols now in effect. Review before next shift.', date: '2024-09-24', time: '06:00 PM', read: true, priority: 'High' },

    // Advanced Diagnostics Center (Lab ID: 8)
    { id: 25, from: 'Dr. Brian Robinson', to: 'Laura Anderson', labId: 8, subject: 'Molecular Testing', message: 'ORD-2024-017 molecular diagnostics complete. Complex case - review with me before reporting.', date: '2024-09-26', time: '03:45 PM', read: false, priority: 'High' },
    { id: 26, from: 'Laura Anderson', to: 'Dr. Brian Robinson', labId: 8, subject: 'Sample Quality', message: 'ORD-2024-018 sample quality excellent. Processing for cancer screening now.', date: '2024-09-23', time: '11:20 AM', read: true, priority: 'Normal' },
    { id: 27, from: 'Admin', to: 'All Staff', labId: 8, subject: 'Advanced Equipment Training', message: 'New molecular diagnostics equipment training next Tuesday. RSVP required.', date: '2024-09-20', time: '04:30 PM', read: true, priority: 'High' },

    // RapidResults Laboratory (Lab ID: 9)
    { id: 28, from: 'Dr. Christopher Lee', to: 'Michelle Garcia', labId: 9, subject: 'Fast Track Testing', message: 'ORD-2024-019 needs same-day results. Please expedite all steps.', date: '2024-09-22', time: '08:45 AM', read: true, priority: 'Urgent' },
    { id: 29, from: 'Michelle Garcia', to: 'Dr. Christopher Lee', labId: 9, subject: 'Results Ready', message: 'Fast COVID test results ready for ORD-2024-019. Patient notified.', date: '2024-09-22', time: '12:30 PM', read: true, priority: 'Normal' },
    { id: 30, from: 'Admin', to: 'All Staff', labId: 9, subject: 'Rapid Testing Expansion', message: 'Adding new rapid testing services next month. Training schedule to follow.', date: '2024-09-18', time: '01:15 PM', read: true, priority: 'Normal' },

    // Sunrise Medical Labs (Lab ID: 10)
    { id: 31, from: 'Dr. Patricia Miller', to: 'Daniel Brown', labId: 10, subject: 'Wellness Panel', message: 'ORD-2024-021 wellness panel complete. All results within normal range.', date: '2024-09-22', time: '02:40 PM', read: false, priority: 'Normal' },
    { id: 32, from: 'Daniel Brown', to: 'Dr. Patricia Miller', labId: 10, subject: 'Vitamin Testing', message: 'ORD-2024-022 vitamin test sample collected. Patient requests detailed report.', date: '2024-09-19', time: '09:15 AM', read: true, priority: 'Normal' },
    { id: 33, from: 'Admin', to: 'All Staff', labId: 10, subject: 'Preventive Care Program', message: 'New preventive care wellness program launching next quarter. Marketing support available.', date: '2024-09-15', time: '03:00 PM', read: true, priority: 'Normal' }
];

// System Users with Lab Permissions
export const systemUsers = [
    {
        id: 1,
        username: 'labadmin',
        password: 'admin123',
        name: 'Lab Administrator',
        email: 'admin@labportal.com',
        role: UserRole.LAB_ADMIN,
        isAdmin: true,
        status: 'Active',
        lastLogin: '2024-10-13 18:45',
        labPermissions: null
    },
    {
        id: 2,
        username: 'labuser',
        password: 'user123',
        name: 'Lab User',
        email: 'user@labportal.com',
        role: UserRole.LAB_USER,
        isAdmin: false,
        status: 'Active',
        lastLogin: '2024-10-13 14:30',
        labPermissions: {
            1: {
                orders: { view: true, create: true, edit: true, delete: false },
                tests: { view: true, create: false, edit: false, delete: false },
                reports: { view: true, create: true, edit: true, delete: false },
                sampleCollection: { view: true, create: false, edit: false, delete: false },
                payments: { view: true, create: false, edit: false, delete: false },
                staff: { view: true, create: false, edit: false, delete: false }
            },
            2: {
                orders: { view: true, create: true, edit: true, delete: false },
                tests: { view: true, create: false, edit: false, delete: false },
                reports: { view: true, create: true, edit: false, delete: false },
                sampleCollection: { view: true, create: false, edit: false, delete: false },
                payments: { view: true, create: false, edit: false, delete: false },
                staff: { view: true, create: false, edit: false, delete: false }
            }
        }
    },
    {
        id: 3,
        username: 'superadmin',
        password: 'admin123',
        name: 'Super Administrator',
        email: 'superadmin@system.com',
        role: UserRole.SUPER_ADMIN,
        isAdmin: true,
        status: 'Active',
        lastLogin: '2024-10-13 19:22',
        labPermissions: null
    }
];
