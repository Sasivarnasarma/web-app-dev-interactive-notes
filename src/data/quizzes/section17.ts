import { Question } from "../../components/ui/Quiz";

export const section17Quiz: Question[] = [
  {
    question: "What is virtualization?",
    answers: [
      {
        answer: "Creating virtual versions of computing resources",
        explanation:
          "Virtualization allows multiple virtual systems or resources to run on shared hardware.",
      },
      {
        answer: "Converting websites into images",
        explanation: "Virtualization is unrelated to image conversion.",
      },
      {
        answer: "Encrypting network traffic",
        explanation: "Encryption is a security process, not virtualization.",
      },
      {
        answer: "Removing operating systems from computers",
        explanation: "Virtualization often involves multiple operating systems.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about creating virtual computing environments.",
    overallExplanation:
      "Virtualization creates virtual versions of computing resources such as servers and operating systems.",
  },
  {
    question: "What is a Virtual Machine (VM)?",
    answers: [
      {
        answer: "A JavaScript framework",
        explanation: "VMs are unrelated to frontend frameworks.",
      },
      {
        answer: "A software-based computer running inside another computer",
        explanation: "VMs simulate complete computer systems inside physical hardware.",
      },
      {
        answer: "A type of database",
        explanation: "VMs are not databases.",
      },
      {
        answer: "A browser extension",
        explanation: "Browser extensions are unrelated to virtualization.",
      },
    ],
    correctAnswer: 1,
    hint: "It behaves like a real computer.",
    overallExplanation:
      "A VM is an isolated virtual computer with its own operating system and resources.",
  },
  {
    question: "What is the role of a hypervisor?",
    answers: [
      {
        answer: "To replace Docker",
        explanation: "Hypervisors and Docker serve different purposes.",
      },
      {
        answer: "To optimize CSS files",
        explanation: "Hypervisors do not manage frontend assets.",
      },
      {
        answer: "To manage and run virtual machines",
        explanation: "Hypervisors create and manage VMs.",
      },
      {
        answer: "To compress databases",
        explanation: "Hypervisors are unrelated to database compression.",
      },
    ],
    correctAnswer: 2,
    hint: "It sits between VMs and hardware.",
    overallExplanation:
      "Hypervisors manage virtualization and allocate resources to virtual machines.",
  },
  {
    question: "Which type of hypervisor runs directly on physical hardware?",
    answers: [
      {
        answer: "Type 2 Hypervisor",
        explanation: "Type 2 hypervisors run on top of operating systems.",
      },
      {
        answer: "Bare Application Hypervisor",
        explanation: "This is not a standard virtualization term.",
      },
      {
        answer: "Container Hypervisor",
        explanation: "Containers use container runtimes, not this type of hypervisor.",
      },
      {
        answer: "Type 1 Hypervisor",
        explanation: "Type 1 hypervisors run directly on hardware.",
      },
    ],
    correctAnswer: 3,
    hint: "Also called bare-metal hypervisors.",
    overallExplanation:
      "Type 1 hypervisors run directly on hardware and are commonly used in enterprise systems.",
  },
  {
    question: "What is one disadvantage of virtual machines?",
    answers: [
      {
        answer: "They require more resources because each VM includes a full OS",
        explanation: "VMs consume significant memory and storage.",
      },
      {
        answer: "They cannot run operating systems",
        explanation: "Running operating systems is their main purpose.",
      },
      {
        answer: "They are impossible to scale",
        explanation: "VMs can still scale.",
      },
      {
        answer: "They do not support networking",
        explanation: "VMs support networking.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about operating systems and resource usage.",
    overallExplanation:
      "VMs are resource-intensive because each VM runs its own full operating system.",
  },
  {
    question: "What is containerization?",
    answers: [
      {
        answer: "A method of deleting applications",
        explanation: "Containerization packages applications.",
      },
      {
        answer: "Packaging applications and dependencies into isolated environments",
        explanation: "Containers bundle applications with required dependencies.",
      },
      {
        answer: "A type of image compression",
        explanation: "Containerization is unrelated to image compression.",
      },
      {
        answer: "Replacing cloud hosting",
        explanation: "Containers often run in cloud environments.",
      },
    ],
    correctAnswer: 1,
    hint: "Applications and dependencies are bundled together.",
    overallExplanation:
      "Containerization creates lightweight isolated environments for running applications consistently.",
  },
  {
    question: "What is the main difference between containers and virtual machines?",
    answers: [
      {
        answer: "Containers include full operating systems",
        explanation: "Containers share the host OS kernel.",
      },
      {
        answer: "Virtual machines share the host OS kernel",
        explanation: "VMs include separate operating systems.",
      },
      {
        answer: "Containers share the host OS kernel while VMs include full operating systems",
        explanation: "This makes containers lighter and faster.",
      },
      {
        answer: "Containers cannot run applications",
        explanation: "Running applications is their primary purpose.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about operating system usage.",
    overallExplanation:
      "Containers share the host OS kernel, while VMs run separate operating systems.",
  },
  {
    question: "Why are containers considered lightweight?",
    answers: [
      {
        answer: "They do not require applications",
        explanation: "Containers are built specifically to run applications.",
      },
      {
        answer: "They replace hardware entirely",
        explanation: "Containers still run on physical or virtual hardware.",
      },
      {
        answer: "They remove networking support",
        explanation: "Containers support networking.",
      },
      {
        answer: "They share the host operating system kernel",
        explanation: "Sharing the host kernel reduces resource overhead.",
      },
    ],
    correctAnswer: 3,
    hint: "No separate full OS is required.",
    overallExplanation:
      "Containers are lightweight because they share the host operating system kernel.",
  },
  {
    question: "What is Docker?",
    answers: [
      {
        answer: "A containerization platform",
        explanation: "Docker is the most widely used container platform.",
      },
      {
        answer: "A database management system",
        explanation: "Docker is not a database system.",
      },
      {
        answer: "A programming language",
        explanation: "Docker is not a language.",
      },
      {
        answer: "A web browser",
        explanation: "Docker is unrelated to browsers.",
      },
    ],
    correctAnswer: 0,
    hint: "It is commonly used to build and run containers.",
    overallExplanation: "Docker is a popular platform for creating and managing containers.",
  },
  {
    question: "What is a Docker image?",
    answers: [
      {
        answer: "A running application instance",
        explanation: "That describes a container.",
      },
      {
        answer: "A read-only template used to create containers",
        explanation: "Docker images contain application code and dependencies.",
      },
      {
        answer: "A screenshot of a container",
        explanation: "Images are templates, not screenshots.",
      },
      {
        answer: "A network configuration file",
        explanation: "Images are broader than networking configuration.",
      },
    ],
    correctAnswer: 1,
    hint: "Containers are created from this.",
    overallExplanation: "Docker images are templates that define application environments.",
  },
  {
    question: "What is a Docker container?",
    answers: [
      {
        answer: "A hardware virtualization device",
        explanation: "Containers are software-level environments.",
      },
      {
        answer: "A type of database query",
        explanation: "Containers are unrelated to database queries.",
      },
      {
        answer: "A running instance of a Docker image",
        explanation: "Containers are live instances created from images.",
      },
      {
        answer: "A programming framework",
        explanation: "Containers are deployment environments.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about execution.",
    overallExplanation:
      "A container is a running isolated environment created from a Docker image.",
  },
  {
    question: "What is the purpose of a Dockerfile?",
    answers: [
      {
        answer: "To store database backups",
        explanation: "Dockerfiles are used for building images.",
      },
      {
        answer: "To replace Kubernetes",
        explanation: "Dockerfiles and Kubernetes serve different purposes.",
      },
      {
        answer: "To manage CSS styles",
        explanation: "Dockerfiles are unrelated to CSS.",
      },
      {
        answer: "To provide instructions for creating Docker images",
        explanation: "Dockerfiles automate image creation.",
      },
    ],
    correctAnswer: 3,
    hint: "It defines how images are built.",
    overallExplanation: "Dockerfiles contain instructions for building Docker images.",
  },
  {
    question: "What problem do containers help solve?",
    answers: [
      {
        answer: '"It works on my machine" environment inconsistencies',
        explanation: "Containers provide consistent environments across systems.",
      },
      {
        answer: "Lack of internet connectivity",
        explanation: "Containers do not solve connectivity issues directly.",
      },
      {
        answer: "Physical hardware failures only",
        explanation: "Containers help deployment consistency more than hardware reliability.",
      },
      {
        answer: "Replacing operating systems completely",
        explanation: "Containers still depend on operating systems.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about consistency between environments.",
    overallExplanation:
      "Containers ensure applications run consistently across development, testing, and production.",
  },
  {
    question: "What is container orchestration?",
    answers: [
      {
        answer: "Manual management of containers only",
        explanation: "Orchestration automates management tasks.",
      },
      {
        answer: "Automating deployment, scaling, and management of containers",
        explanation: "Orchestration platforms handle large-scale container management.",
      },
      {
        answer: "Compressing containers",
        explanation: "Orchestration is unrelated to compression.",
      },
      {
        answer: "Converting containers into virtual machines",
        explanation: "Orchestration manages containers directly.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about automation at scale.",
    overallExplanation:
      "Container orchestration automates container deployment, scaling, networking, and recovery.",
  },
  {
    question: "Which platform is the most widely used container orchestration system?",
    answers: [
      {
        answer: "Photoshop",
        explanation: "Photoshop is an image editor.",
      },
      {
        answer: "GitHub",
        explanation: "GitHub is a code hosting platform.",
      },
      {
        answer: "Kubernetes",
        explanation: "Kubernetes is the most popular orchestration platform.",
      },
      {
        answer: "Apache",
        explanation: "Apache is a web server.",
      },
    ],
    correctAnswer: 2,
    hint: "Often abbreviated as K8s.",
    overallExplanation: "Kubernetes automates deployment, scaling, and management of containers.",
  },
  {
    question: "What is a Kubernetes Pod?",
    answers: [
      {
        answer: "A database engine",
        explanation: "Pods are deployment units.",
      },
      {
        answer: "A Docker image registry",
        explanation: "Registries store images, not pods.",
      },
      {
        answer: "A physical server",
        explanation: "Pods are virtual orchestration objects.",
      },
      {
        answer: "The smallest deployable unit in Kubernetes",
        explanation: "Pods contain one or more containers.",
      },
    ],
    correctAnswer: 3,
    hint: "It may contain one or more containers.",
    overallExplanation: "Pods are the smallest deployable Kubernetes objects and run containers.",
  },
  {
    question: "What does self-healing mean in Kubernetes?",
    answers: [
      {
        answer: "Kubernetes automatically restarts failed containers",
        explanation: "Self-healing improves reliability and uptime.",
      },
      {
        answer: "Kubernetes repairs physical hardware",
        explanation: "Kubernetes manages containers, not hardware repair.",
      },
      {
        answer: "Containers automatically write application code",
        explanation: "Self-healing does not generate code.",
      },
      {
        answer: "Kubernetes deletes all failed applications permanently",
        explanation: "Failed containers are typically restarted.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about reliability and recovery.",
    overallExplanation:
      "Kubernetes improves system reliability by automatically recovering failed containers.",
  },
  {
    question: "Why are volumes important in containers?",
    answers: [
      {
        answer: "They improve CSS rendering",
        explanation: "Volumes are unrelated to frontend styling.",
      },
      {
        answer: "They provide persistent storage",
        explanation: "Volumes preserve data even if containers stop or restart.",
      },
      {
        answer: "They replace operating systems",
        explanation: "Volumes only manage storage.",
      },
      {
        answer: "They disable networking",
        explanation: "Volumes are unrelated to networking.",
      },
    ],
    correctAnswer: 1,
    hint: "Containers are temporary, but data often should not be.",
    overallExplanation: "Volumes allow containers to store persistent data safely.",
  },
  {
    question: "Which architecture style commonly uses containers extensively?",
    answers: [
      {
        answer: "Monolithic architecture only",
        explanation: "Containers are especially popular with microservices.",
      },
      {
        answer: "Paper-based architecture",
        explanation: "This is not a software architecture.",
      },
      {
        answer: "Microservices architecture",
        explanation: "Containers work well for independently deployable services.",
      },
      {
        answer: "Single-threaded architecture only",
        explanation: "Containers are not limited to threading models.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about small independent services.",
    overallExplanation:
      "Containers are heavily used in microservices architectures for scalability and isolation.",
  },
  {
    question: "Which statement best describes the relationship between DevOps and containers?",
    answers: [
      {
        answer: "Containers are unrelated to DevOps",
        explanation: "Containers are central to modern DevOps workflows.",
      },
      {
        answer: "Containers remove the need for cloud infrastructure",
        explanation: "Containers are often used with cloud systems.",
      },
      {
        answer: "Containers replace CI/CD pipelines completely",
        explanation: "Containers complement CI/CD pipelines.",
      },
      {
        answer: "Containers help automate deployment and improve consistency",
        explanation: "Containers simplify CI/CD pipelines and infrastructure management.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about automation and deployment consistency.",
    overallExplanation:
      "Containers are essential in DevOps because they improve portability, automation, and deployment reliability.",
  },
];
