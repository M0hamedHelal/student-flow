// غيّرها إلى false لما الـ API يجهز
export const USE_MOCK = true;

export const delay = (ms = 500) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const mockCourses = [
  { id: 1, name: 'Database Systems', code: 'CS301', instructor: 'Dr. Ahmed', description: 'Relational databases and SQL' },
  { id: 2, name: 'Operating Systems', code: 'CS305', instructor: 'Dr. Mona', description: 'Processes, memory and scheduling' },
  { id: 3, name: 'Software Engineering', code: 'CS310', instructor: 'Dr. Khaled', description: 'Requirements, design and testing' },
  { id: 4, name: 'Human Computer Interaction', code: 'CS320', instructor: 'Dr. Sara', description: 'Usability and interface design' },
];

export const mockTasks = [
  { id: 1, title: 'Database Assignment 1', description: 'Solve SQL questions', courseId: 1, dueDate: '2026-12-15', priority: 'High', status: 'In Progress', updatedAt: '2026-12-09T14:30:00' },
  { id: 2, title: 'ER Diagram Project', description: 'Design the ER diagram', courseId: 1, dueDate: '2026-12-22', priority: 'Medium', status: 'To Do', updatedAt: '2026-12-08T10:00:00' },
  { id: 3, title: 'Process Scheduling Lab', description: 'Implement Round Robin', courseId: 2, dueDate: '2026-12-12', priority: 'High', status: 'To Do', updatedAt: '2026-12-07T09:15:00' },
  { id: 4, title: 'Memory Management Report', description: 'Paging and segmentation', courseId: 2, dueDate: '2026-12-05', priority: 'Medium', status: 'In Progress', updatedAt: '2026-12-06T18:45:00' },
  { id: 5, title: 'SRS Document', description: 'Write the requirements', courseId: 3, dueDate: '2026-12-18', priority: 'High', status: 'In Progress', updatedAt: '2026-12-10T08:20:00' },
  { id: 6, title: 'UML Diagrams', description: 'Class and sequence diagrams', courseId: 3, dueDate: '2026-12-02', priority: 'Low', status: 'Completed', updatedAt: '2026-12-02T20:00:00' },
  { id: 7, title: 'Usability Test Report', description: 'Test with 5 users', courseId: 4, dueDate: '2026-12-25', priority: 'Medium', status: 'To Do', updatedAt: '2026-12-04T12:10:00' },
  { id: 8, title: 'Wireframes', description: 'Low-fidelity wireframes', courseId: 4, dueDate: '2026-12-01', priority: 'Medium', status: 'Completed', updatedAt: '2026-12-01T16:00:00' },
];