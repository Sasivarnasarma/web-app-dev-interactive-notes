import { Question } from "../../components/ui/Quiz";

export const section18Quiz: Question[] = [
  {
    question: "What is cloud computing?",
    answers: [
      {
        answer: "Delivering computing services over the internet",
        explanation:
          "Cloud computing provides services like servers, storage, and databases through the internet.",
      },
      {
        answer: "Building hardware components manually",
        explanation:
          "Cloud computing focuses on internet-based computing services, not hardware manufacturing.",
      },
      {
        answer: "Writing only frontend applications",
        explanation: "Cloud computing supports many types of applications and infrastructure.",
      },
      {
        answer: "Creating physical data centers at home",
        explanation: "Cloud computing uses provider-managed infrastructure.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about internet-based infrastructure and services.",
    overallExplanation:
      "Cloud computing delivers computing resources such as servers, storage, and applications through the internet.",
  },
  {
    question:
      "Which characteristic of cloud computing allows resources to scale quickly when demand changes?",
    answers: [
      {
        answer: "Resource pooling",
        explanation: "Resource pooling means shared infrastructure.",
      },
      {
        answer: "Rapid elasticity",
        explanation: "Rapid elasticity allows fast scaling of cloud resources.",
      },
      {
        answer: "Measured service",
        explanation: "Measured service refers to usage-based billing.",
      },
      {
        answer: "Broad network access",
        explanation: "Broad network access means services are accessible over the internet.",
      },
    ],
    correctAnswer: 1,
    hint: "It involves scaling resources dynamically.",
    overallExplanation:
      "Rapid elasticity allows cloud systems to automatically increase or decrease resources as needed.",
  },
  {
    question: "What does IaaS stand for?",
    answers: [
      {
        answer: "Integration as a Service",
        explanation:
          "While integration services exist, IaaS stands for Infrastructure as a Service.",
      },
      {
        answer: "Internet as a Service",
        explanation: "This is not the correct cloud service model term.",
      },
      {
        answer: "Infrastructure as a Service",
        explanation: "IaaS provides virtual infrastructure resources like servers and storage.",
      },
      {
        answer: "Information as a Service",
        explanation: "This is not the meaning of IaaS.",
      },
    ],
    correctAnswer: 2,
    hint: "This model focuses on virtual infrastructure.",
    overallExplanation:
      "IaaS provides computing infrastructure such as virtual machines, networking, and storage.",
  },
  {
    question: "In the IaaS model, what does the cloud provider mainly manage?",
    answers: [
      {
        answer: "Only application code",
        explanation: "Users typically manage applications in IaaS.",
      },
      {
        answer: "Business requirements",
        explanation: "Providers do not manage business logic.",
      },
      {
        answer: "Frontend website design",
        explanation: "Frontend design is unrelated to infrastructure management.",
      },
      {
        answer: "Physical infrastructure and hardware",
        explanation: "Cloud providers manage physical servers, networking, and infrastructure.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about hardware and physical resources.",
    overallExplanation:
      "In IaaS, the provider manages the physical infrastructure while users manage operating systems and applications.",
  },
  {
    question:
      "Which cloud service model provides fully managed software applications accessible through browsers?",
    answers: [
      {
        answer: "SaaS",
        explanation: "SaaS provides complete software solutions through the web.",
      },
      {
        answer: "PaaS",
        explanation: "PaaS provides development platforms.",
      },
      {
        answer: "IaaS",
        explanation: "IaaS provides infrastructure resources.",
      },
      {
        answer: "FaaS",
        explanation: "FaaS relates to serverless functions.",
      },
    ],
    correctAnswer: 0,
    hint: "Examples include Gmail and Google Docs.",
    overallExplanation:
      "SaaS delivers fully managed software applications accessible through web browsers.",
  },
  {
    question: "Which of the following is an example of PaaS?",
    answers: [
      {
        answer: "AWS EC2",
        explanation: "EC2 is an IaaS service.",
      },
      {
        answer: "Heroku",
        explanation: "Heroku is a Platform as a Service provider.",
      },
      {
        answer: "Google Docs",
        explanation: "Google Docs is SaaS.",
      },
      {
        answer: "VMware ESXi",
        explanation: "VMware ESXi is a hypervisor.",
      },
    ],
    correctAnswer: 1,
    hint: "This platform helps developers deploy applications without managing infrastructure.",
    overallExplanation:
      "PaaS platforms like Heroku simplify application deployment and infrastructure management.",
  },
  {
    question: "What is the main advantage of SaaS for end users?",
    answers: [
      {
        answer: "Users must manage physical servers",
        explanation: "SaaS removes infrastructure management responsibilities.",
      },
      {
        answer: "Users control the operating system kernel",
        explanation: "SaaS users do not manage operating systems.",
      },
      {
        answer: "No installation and automatic updates",
        explanation: "SaaS applications are browser-accessible and provider-managed.",
      },
      {
        answer: "Users build data centers themselves",
        explanation: "SaaS providers handle infrastructure.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about simplicity and accessibility.",
    overallExplanation:
      "SaaS provides ready-to-use software with minimal maintenance requirements.",
  },
  {
    question: "What is a public cloud?",
    answers: [
      {
        answer: "A cloud accessible only within a single building",
        explanation: "Public clouds are globally accessible.",
      },
      {
        answer: "A cloud owned by one private company only",
        explanation: "That describes a private cloud.",
      },
      {
        answer: "A local server running without internet",
        explanation: "Public clouds are internet-based.",
      },
      {
        answer: "Cloud infrastructure shared among multiple customers",
        explanation: "Public clouds are shared environments provided over the internet.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about shared infrastructure.",
    overallExplanation:
      "Public clouds provide shared internet-based infrastructure to multiple users.",
  },
  {
    question: "What is serverless computing?",
    answers: [
      {
        answer: "A model where developers focus on code while providers manage infrastructure",
        explanation: "Serverless computing abstracts server management.",
      },
      {
        answer: "Applications running without any servers existing",
        explanation: "Servers still exist but are managed by providers.",
      },
      {
        answer: "Building physical servers manually",
        explanation: "Serverless simplifies infrastructure management.",
      },
      {
        answer: "Disabling cloud scalability",
        explanation: "Serverless platforms scale automatically.",
      },
    ],
    correctAnswer: 0,
    hint: "Developers focus mainly on application logic.",
    overallExplanation:
      "Serverless computing allows developers to deploy code without managing servers directly.",
  },
  {
    question: "Which service is an example of Function as a Service (FaaS)?",
    answers: [
      {
        answer: "Docker Hub",
        explanation: "Docker Hub is a container registry.",
      },
      {
        answer: "AWS Lambda",
        explanation: "AWS Lambda is a serverless function execution platform.",
      },
      {
        answer: "Google Chrome",
        explanation: "Chrome is a web browser.",
      },
      {
        answer: "VirtualBox",
        explanation: "VirtualBox is virtualization software.",
      },
    ],
    correctAnswer: 1,
    hint: "This service executes event-driven cloud functions.",
    overallExplanation:
      "FaaS platforms execute small functions in response to events without requiring server management.",
  },
  {
    question: "What is auto-scaling in cloud computing?",
    answers: [
      {
        answer: "Automatically changing website colors",
        explanation: "Auto-scaling relates to infrastructure resources.",
      },
      {
        answer: "Automatically writing application code",
        explanation: "Auto-scaling manages infrastructure resources.",
      },
      {
        answer: "Automatically adjusting resources based on demand",
        explanation: "Auto-scaling increases or decreases resources dynamically.",
      },
      {
        answer: "Automatically deleting servers permanently",
        explanation: "Auto-scaling adjusts resources as needed.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about dynamic resource management.",
    overallExplanation:
      "Auto-scaling automatically adjusts cloud resources to match workload demand.",
  },
  {
    question: "What is the purpose of load balancing?",
    answers: [
      {
        answer: "To compress frontend files",
        explanation: "Compression is unrelated to load balancing.",
      },
      {
        answer: "To delete unused databases",
        explanation: "Load balancing does not manage database deletion.",
      },
      {
        answer: "To replace cloud providers",
        explanation: "Load balancing works within cloud environments.",
      },
      {
        answer: "To distribute traffic across multiple servers",
        explanation: "Load balancing improves performance and reliability.",
      },
    ],
    correctAnswer: 3,
    hint: "It prevents individual servers from becoming overloaded.",
    overallExplanation:
      "Load balancing distributes traffic across multiple servers for scalability and reliability.",
  },
  {
    question: "What is IAM in cloud computing?",
    answers: [
      {
        answer: "Identity and Access Management",
        explanation: "IAM controls authentication and permissions.",
      },
      {
        answer: "Internet Application Mapping",
        explanation: "IAM refers to security and access control.",
      },
      {
        answer: "Integrated Application Model",
        explanation: "This is not the meaning of IAM.",
      },
      {
        answer: "Infrastructure Allocation Method",
        explanation: "IAM focuses on identities and access.",
      },
    ],
    correctAnswer: 0,
    hint: "It manages permissions and authentication.",
    overallExplanation:
      "IAM manages users, authentication, and access permissions in cloud environments.",
  },
  {
    question: "What is the shared responsibility model in cloud security?",
    answers: [
      {
        answer: "Only the cloud provider is responsible for all security",
        explanation: "Customers also have security responsibilities.",
      },
      {
        answer: "Security responsibilities are divided between provider and customer",
        explanation:
          "Providers secure infrastructure while customers secure applications and data.",
      },
      {
        answer: "Only customers are responsible for all security",
        explanation: "Providers secure the cloud infrastructure.",
      },
      {
        answer: "Security responsibilities are ignored in cloud systems",
        explanation: "Security is critical in cloud computing.",
      },
    ],
    correctAnswer: 1,
    hint: "Both provider and customer share responsibilities.",
    overallExplanation:
      "The shared responsibility model divides security tasks between cloud providers and customers.",
  },
  {
    question: "What is Infrastructure as Code (IaC)?",
    answers: [
      {
        answer: "Replacing programming languages",
        explanation: "IaC complements programming workflows.",
      },
      {
        answer: "Writing frontend CSS files",
        explanation: "IaC focuses on infrastructure configuration.",
      },
      {
        answer: "Managing infrastructure using code and automation",
        explanation: "IaC automates infrastructure setup and management.",
      },
      {
        answer: "Building physical servers manually",
        explanation: "IaC automates infrastructure management.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about automation and reproducibility.",
    overallExplanation: "IaC allows infrastructure to be provisioned and managed programmatically.",
  },
  {
    question: "Which of the following is a major cloud provider?",
    answers: [
      {
        answer: "Git Bash",
        explanation: "Git Bash is a command-line tool.",
      },
      {
        answer: "Photoshop",
        explanation: "Photoshop is an image editing tool.",
      },
      {
        answer: "React",
        explanation: "React is a frontend library.",
      },
      {
        answer: "AWS",
        explanation: "AWS is the largest cloud provider.",
      },
    ],
    correctAnswer: 3,
    hint: "It provides services like EC2 and S3.",
    overallExplanation: "AWS is one of the world's leading cloud computing providers.",
  },
  {
    question: "What is vendor lock-in?",
    answers: [
      {
        answer: "Dependence on a single cloud provider",
        explanation: "Vendor lock-in makes migration difficult.",
      },
      {
        answer: "Using multiple cloud providers simultaneously",
        explanation: "That describes a multi-cloud strategy.",
      },
      {
        answer: "Locking physical server rooms",
        explanation: "Vendor lock-in relates to provider dependency.",
      },
      {
        answer: "Encrypting cloud storage",
        explanation: "Encryption is unrelated to vendor lock-in.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about dependency on one provider.",
    overallExplanation:
      "Vendor lock-in occurs when organizations become heavily dependent on one cloud provider.",
  },
  {
    question: "What is object storage commonly used for?",
    answers: [
      {
        answer: "Running operating systems directly",
        explanation: "Operating systems usually use block storage.",
      },
      {
        answer: "Storing files like images, videos, and backups",
        explanation: "Object storage is ideal for unstructured file storage.",
      },
      {
        answer: "Managing physical hardware",
        explanation: "Object storage is for data storage.",
      },
      {
        answer: "Replacing internet connections",
        explanation: "Object storage is unrelated to networking connectivity.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about cloud file storage services like S3.",
    overallExplanation:
      "Object storage is designed for scalable storage of files and unstructured data.",
  },
  {
    question: "What is high availability in cloud computing?",
    answers: [
      {
        answer: "Using only one server for all traffic",
        explanation: "High availability usually requires redundancy.",
      },
      {
        answer: "Making servers available only during work hours",
        explanation: "High availability focuses on continuous access.",
      },
      {
        answer: "Keeping systems reliable and accessible with minimal downtime",
        explanation: "High availability aims for continuous service uptime.",
      },
      {
        answer: "Removing backups permanently",
        explanation: "Backups support availability and recovery.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about uptime and reliability.",
    overallExplanation:
      "High availability ensures systems remain accessible and operational with minimal interruptions.",
  },
  {
    question: "Why are containers commonly used in cloud-native applications?",
    answers: [
      {
        answer: "Because containers disable scalability",
        explanation: "Containers actually improve scalability.",
      },
      {
        answer: "Because containers replace all networking systems",
        explanation: "Containers still rely on networking.",
      },
      {
        answer: "Because containers remove the need for cloud infrastructure",
        explanation: "Containers often run inside cloud environments.",
      },
      {
        answer: "Because containers improve scalability, portability, and automation",
        explanation: "Containers are lightweight and ideal for cloud-native architectures.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about modern cloud-native systems and DevOps.",
    overallExplanation:
      "Containers support scalable, portable, and automated cloud-native application deployment.",
  },
];
