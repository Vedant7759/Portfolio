import {
  BrainCircuit,
  Landmark,
  LockKeyhole,
  Microscope,
  ShieldAlert,
  ShoppingCart,
} from 'lucide-react';

/**
 * Single source of truth for projects.
 * Used by the Projects section, case-study modal, command palette and terminal.
 * `area` drives the filter pills.
 */
export const featuredProjects = [
  {
    id: 'myeloma',
    index: '01',
    title: 'Multiple Myeloma Cell Detection System',
    category: 'AI & Computer Vision',
    area: 'AI & ML',
    icon: Microscope,
    visualClass: 'myeloma-visual',
    images: ['/images/projects/MM.png'],
    summary:
      'A computer-vision system designed to detect Multiple Myeloma / plasma cells in microscopic bone-marrow images.',
    problem:
      'Manually spotting plasma cells in bone-marrow microscopy is slow and depends heavily on expert availability.',
    approach:
      'Trained a YOLO-based object detector on annotated microscopic images and evaluated it with standard detection metrics.',
    details: [
      'Developed a computer-vision approach to identify Multiple Myeloma / plasma cells in microscopic bone-marrow images using YOLO-based object detection.',
      'Worked with a dataset of 512 microscopic images and explored CNN-based image analysis for cell detection.',
      'Evaluated model performance using Precision, Recall, mAP@50, mAP@50:95, and F1-score to assess detection quality.',
      'The project explores AI-assisted microscopic image analysis as a research prototype, not a replacement for clinical diagnosis.',
    ],
    metrics: [
      { label: 'Images', value: '512' },
      { label: 'Model', value: 'YOLO' },
      { label: 'Metrics', value: 'mAP · F1' },
    ],
    tech: ['Python', 'YOLO', 'CNN', 'Computer Vision'],
    github: '',
    live: '',
  },
  {
    id: 'accident',
    index: '02',
    title: 'Smart Accident Alert System',
    category: 'IoT & Embedded',
    area: 'IoT & Embedded',
    icon: ShieldAlert,
    visualClass: 'accident-visual',
    images: ['/images/projects/SAA_1.jpeg', '/images/projects/SAA_2.jpeg'],
    summary:
      'An IoT-based accident-alert prototype that uses GPS and GSM modules to share location and send SMS notifications to emergency contacts.',
    problem:
      'After a road accident, delays in informing family or emergency services can cost critical time.',
    approach:
      'Combined a microcontroller with GPS + GSM modules so an incident automatically triggers an SMS with the live location.',
    details: [
      'Built an IoT-based accident-alert prototype using Arduino / ESP32, GPS, and GSM modules to support incident reporting and location sharing.',
      'Integrated the Blynk app to monitor the connected system remotely through a mobile interface.',
      'Used an LCD to display system status and provide local feedback during operation.',
      'Designed the alert workflow to communicate incident information and location to emergency contacts through SMS.',
    ],
    metrics: [
      { label: 'Alerts', value: 'SMS' },
      { label: 'Location', value: 'GPS' },
      { label: 'Remote', value: 'Blynk' },
    ],
    tech: ['Arduino', 'ESP32', 'GPS', 'GSM', 'Embedded C'],
    github: '',
    live: '',
  },
  {
    id: 'heritage',
    index: '03',
    title: 'Heritage Heaven',
    category: 'Web Development',
    area: 'Web',
    icon: Landmark,
    visualClass: 'heritage-visual',
    images: ['/images/projects/Heritage_Heaven.jpeg'],
    summary:
      'A responsive web platform showcasing India’s heritage sites through categorized destinations, galleries, and informative content.',
    problem:
      'Information about Indian heritage destinations is scattered and rarely presented in an engaging, organised way.',
    approach:
      'Designed a responsive, category-driven site with galleries and rich content, deployed on Firebase Hosting.',
    details: [
      'Developed a responsive web platform that brings Indian heritage destinations together in an organized and accessible digital experience.',
      'Created categorized destination sections, image galleries, and informative content to help visitors explore historical places.',
      'Built the interface using HTML5, CSS3, JavaScript, and Bootstrap, with Firebase included in the project stack.',
      'Focused on responsive layouts, intuitive navigation, and a visually engaging experience across desktop and mobile screens.',
    ],
    metrics: [
      { label: 'Status', value: 'Live' },
      { label: 'Hosting', value: 'Firebase' },
      { label: 'Layout', value: 'Responsive' },
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Firebase'],
    github: '',
    live: 'https://heritage-heaven.web.app/#home',
  },
];

export const otherProjects = [
  {
    id: 'reasonx',
    index: '04',
    title: 'ReasonX',
    category: 'Generative AI',
    area: 'AI & ML',
    icon: BrainCircuit,
    images: [],
    summary:
      'A local-first LLM reasoning and evaluation platform for experimenting with prompting strategies and comparing model outputs.',
    details: [
      'Explores zero-shot, few-shot, structured prompting, and self-verification workflows for local model evaluation.',
      'Runs models locally through Ollama so experiments stay private and cost-free.',
    ],
    tech: ['Python', 'Ollama', 'LLMs', 'Evaluation'],
    github: '',
    live: '',
  },
  {
    id: 'trolley',
    index: '05',
    title: 'Smart Trolley System',
    category: 'IoT',
    area: 'IoT & Embedded',
    icon: ShoppingCart,
    images: [],
    summary:
      'An RFID-enabled smart trolley concept combining embedded hardware with a connected shopping and checkout dashboard.',
    details: [
      'Connects item scanning and cart status with a web dashboard to demonstrate a more streamlined shopping flow.',
      'ESP32 + RFID reader with an OLED display for on-trolley feedback.',
    ],
    tech: ['ESP32', 'RFID', 'OLED', 'React', 'Node.js'],
    github: '',
    live: '',
  },
  {
    id: 'secureshare',
    index: '06',
    title: 'SecureShare',
    category: 'Security',
    area: 'Security',
    icon: LockKeyhole,
    images: [],
    summary: 'A supporting project focused on secure file sharing.',
    details: [
      'The project is listed on my resume. Detailed features and the final technology stack will be added once the project information is confirmed.',
    ],
    tech: [],
    github: '',
    live: '',
  },
];

export const allProjects = [...featuredProjects, ...otherProjects];

export const projectFilters = ['All', 'AI & ML', 'IoT & Embedded', 'Web', 'Security'];

/** Opens the case-study modal for a project from anywhere in the app. */
export const openProject = (id) => {
  window.dispatchEvent(new CustomEvent('open-project', { detail: id }));
};
