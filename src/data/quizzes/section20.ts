import { Question } from "../../components/ui/Quiz";

export const section20Quiz: Question[] = [
  {
    question: "What is version control?",
    answers: [
      {
        answer: "A system that tracks changes in files over time",
        explanation: "Version control helps developers manage and track file changes.",
      },
      {
        answer: "A system for designing websites",
        explanation: "Website design involves frontend technologies, not version control.",
      },
      {
        answer: "A cloud hosting service",
        explanation: "Hosting services are different from version control systems.",
      },
      {
        answer: "A database management tool",
        explanation: "Databases are unrelated to version control fundamentals.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about tracking file history and collaboration.",
    overallExplanation:
      "Version control systems help track file changes, manage history, and support collaboration.",
  },
  {
    question: "What is Git?",
    answers: [
      {
        answer: "A programming language",
        explanation: "Git is not a programming language.",
      },
      {
        answer: "A distributed version control system",
        explanation: "Git is the most widely used distributed version control system.",
      },
      {
        answer: "A cloud provider",
        explanation: "Git is a version control tool.",
      },
      {
        answer: "A web browser",
        explanation: "Browsers are unrelated to Git.",
      },
    ],
    correctAnswer: 1,
    hint: "It helps developers track and manage source code.",
    overallExplanation:
      "Git is a distributed version control system used for tracking and collaborating on code changes.",
  },
  {
    question:
      "What is the main difference between centralized and distributed version control systems?",
    answers: [
      {
        answer: "Distributed systems require no internet",
        explanation: "Distributed systems can still use internet-based remotes.",
      },
      {
        answer: "Distributed systems cannot track changes",
        explanation: "Tracking changes is a core feature.",
      },
      {
        answer: "Centralized systems store the repository history only on one central server",
        explanation: "Distributed systems give every developer a full repository copy.",
      },
      {
        answer: "Centralized systems do not support collaboration",
        explanation: "Centralized systems do support collaboration.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about where repository history is stored.",
    overallExplanation:
      "Distributed version control systems allow every developer to have a full copy of repository history.",
  },
  {
    question: "What is a Git repository?",
    answers: [
      {
        answer: "A programming framework",
        explanation: "Frameworks are unrelated to repositories.",
      },
      {
        answer: "A cloud deployment platform",
        explanation: "Git repositories store project version history.",
      },
      {
        answer: "A database server",
        explanation: "Repositories are not databases.",
      },
      {
        answer: "A project tracked by Git",
        explanation: "Repositories contain project files and Git history.",
      },
    ],
    correctAnswer: 3,
    hint: "It stores files, commits, and history.",
    overallExplanation:
      "A Git repository contains project files, commits, branches, and version history.",
  },
  {
    question: "Which command initializes a new Git repository?",
    answers: [
      {
        answer: "git init",
        explanation: "git init creates a new Git repository.",
      },
      {
        answer: "git start",
        explanation: "There is no standard Git command called git start.",
      },
      {
        answer: "git create",
        explanation: "This is not a valid Git command.",
      },
      {
        answer: "git begin",
        explanation: "This command does not initialize repositories.",
      },
    ],
    correctAnswer: 0,
    hint: "It creates the hidden .git directory.",
    overallExplanation:
      "The git init command initializes a repository and creates Git tracking metadata.",
  },
  {
    question: "What does the git status command show?",
    answers: [
      {
        answer: "Current operating system version",
        explanation: "git status relates to repository changes.",
      },
      {
        answer: "Modified, staged, and untracked files",
        explanation: "git status displays the repository state.",
      },
      {
        answer: "Only commit history",
        explanation: "Commit history is shown with git log.",
      },
      {
        answer: "Database connection information",
        explanation: "Git does not manage database connections.",
      },
    ],
    correctAnswer: 1,
    hint: "It helps developers see repository changes.",
    overallExplanation:
      "git status displays the current repository state including tracked and untracked changes.",
  },
  {
    question: "What is the purpose of the staging area in Git?",
    answers: [
      {
        answer: "To permanently delete files",
        explanation: "The staging area prepares files for commits.",
      },
      {
        answer: "To deploy applications automatically",
        explanation: "Deployment is unrelated to staging.",
      },
      {
        answer: "To temporarily hold changes before committing",
        explanation: "Staging allows selective commits.",
      },
      {
        answer: "To encrypt repository files",
        explanation: "Staging does not encrypt files.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about preparing changes before saving them permanently.",
    overallExplanation:
      "The staging area lets developers choose which changes to include in a commit.",
  },
  {
    question: "Which command stages all modified files?",
    answers: [
      {
        answer: "git commit .",
        explanation: "git commit creates commits, not staging.",
      },
      {
        answer: "git merge .",
        explanation: "git merge combines branches.",
      },
      {
        answer: "git push .",
        explanation: "git push uploads commits to remotes.",
      },
      {
        answer: "git add .",
        explanation: "git add . stages all changes.",
      },
    ],
    correctAnswer: 3,
    hint: "This command adds changes to the staging area.",
    overallExplanation: "git add . stages all modified and new files for the next commit.",
  },
  {
    question: "What is a commit in Git?",
    answers: [
      {
        answer: "A saved snapshot of project changes",
        explanation: "Commits record project history.",
      },
      {
        answer: "A cloud storage service",
        explanation: "Commits are snapshots in version control.",
      },
      {
        answer: "A deployment pipeline",
        explanation: "Pipelines automate builds and deployments.",
      },
      {
        answer: "A branch deletion process",
        explanation: "Commits are unrelated to branch deletion.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about saving project history.",
    overallExplanation: "Commits represent saved snapshots of repository changes.",
  },
  {
    question: "What is a Git branch?",
    answers: [
      {
        answer: "A remote server",
        explanation: "Branches are development paths.",
      },
      {
        answer: "An independent line of development",
        explanation: "Branches allow developers to work separately.",
      },
      {
        answer: "A database table",
        explanation: "Git branches are unrelated to databases.",
      },
      {
        answer: "A deployment tool",
        explanation: "Branches are for code development.",
      },
    ],
    correctAnswer: 1,
    hint: "Developers use it for features and bug fixes.",
    overallExplanation: "Branches isolate development work without affecting the main codebase.",
  },
  {
    question: "Which command creates a new branch?",
    answers: [
      {
        answer: "git merge feature-login",
        explanation: "git merge combines branches.",
      },
      {
        answer: "git push feature-login",
        explanation: "git push uploads commits to remotes.",
      },
      {
        answer: "git branch feature-login",
        explanation: "This creates a new branch called feature-login.",
      },
      {
        answer: "git init feature-login",
        explanation: "git init initializes repositories.",
      },
    ],
    correctAnswer: 2,
    hint: "This command uses the word 'branch'.",
    overallExplanation: "git branch creates new development branches.",
  },
  {
    question: "What is a merge conflict?",
    answers: [
      {
        answer: "A GitHub authentication issue",
        explanation: "Authentication is unrelated.",
      },
      {
        answer: "A server hardware failure",
        explanation: "Merge conflicts are repository-related.",
      },
      {
        answer: "A type of deployment error",
        explanation: "Merge conflicts occur during branch merging.",
      },
      {
        answer: "A problem caused when Git cannot automatically combine changes",
        explanation: "Conflicts occur when multiple changes affect the same code.",
      },
    ],
    correctAnswer: 3,
    hint: "It happens when two changes overlap.",
    overallExplanation:
      "Merge conflicts occur when Git cannot automatically resolve competing changes.",
  },
  {
    question: "What does git pull do?",
    answers: [
      {
        answer: "Fetches and merges remote changes into the current branch",
        explanation: "git pull combines fetching and merging.",
      },
      {
        answer: "Deletes remote repositories",
        explanation: "git pull downloads and merges updates.",
      },
      {
        answer: "Creates a new branch",
        explanation: "Branch creation uses git branch.",
      },
      {
        answer: "Stages files automatically",
        explanation: "Staging uses git add.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about downloading updates from remotes.",
    overallExplanation: "git pull retrieves remote changes and merges them into the local branch.",
  },
  {
    question: "What is the difference between git fetch and git pull?",
    answers: [
      {
        answer: "git fetch deletes local commits",
        explanation: "git fetch does not delete commits.",
      },
      {
        answer: "git fetch downloads updates without merging them",
        explanation: "git pull fetches and merges automatically.",
      },
      {
        answer: "git pull only stages files",
        explanation: "git pull merges remote updates.",
      },
      {
        answer: "There is no difference",
        explanation: "They behave differently.",
      },
    ],
    correctAnswer: 1,
    hint: "One command merges automatically, the other does not.",
    overallExplanation:
      "git fetch downloads updates only, while git pull downloads and merges them.",
  },
  {
    question: "What is a pull request (PR)?",
    answers: [
      {
        answer: "A server scaling request",
        explanation: "Pull requests are unrelated to infrastructure scaling.",
      },
      {
        answer: "A request to delete repositories",
        explanation: "Pull requests are for reviewing code changes.",
      },
      {
        answer: "A request to review and merge code changes",
        explanation: "Pull requests support collaboration and code review.",
      },
      {
        answer: "A database backup method",
        explanation: "Pull requests relate to Git collaboration.",
      },
    ],
    correctAnswer: 2,
    hint: "Teams use it before merging code.",
    overallExplanation:
      "Pull requests allow teams to review and discuss code changes before merging.",
  },
  {
    question: "What is the purpose of a .gitignore file?",
    answers: [
      {
        answer: "To permanently remove repositories",
        explanation: ".gitignore prevents files from being tracked.",
      },
      {
        answer: "To automate deployments",
        explanation: "Deployment automation uses CI/CD tools.",
      },
      {
        answer: "To improve server performance",
        explanation: ".gitignore affects repository tracking.",
      },
      {
        answer: "To specify files Git should ignore",
        explanation: "Sensitive and unnecessary files are commonly ignored.",
      },
    ],
    correctAnswer: 3,
    hint: "Common examples include node_modules and .env files.",
    overallExplanation: ".gitignore excludes specific files and folders from Git tracking.",
  },
  {
    question: "Why should developers avoid committing secrets such as API keys?",
    answers: [
      {
        answer: "Because secrets can expose security vulnerabilities",
        explanation: "Committed secrets may be publicly exposed.",
      },
      {
        answer: "Because secrets increase application speed",
        explanation: "Secrets do not improve performance.",
      },
      {
        answer: "Because Git cannot store text files",
        explanation: "Git stores text files normally.",
      },
      {
        answer: "Because API keys prevent branching",
        explanation: "Branching is unrelated.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about security risks.",
    overallExplanation:
      "Sensitive credentials should never be committed because they may be exposed publicly.",
  },
  {
    question: "What is semantic versioning?",
    answers: [
      {
        answer: "A Git encryption method",
        explanation: "Semantic versioning is unrelated to encryption.",
      },
      {
        answer: "A system using MAJOR.MINOR.PATCH version numbers",
        explanation: "Semantic versioning standardizes release numbering.",
      },
      {
        answer: "A database replication strategy",
        explanation: "It is a version numbering system.",
      },
      {
        answer: "A GitHub authentication protocol",
        explanation: "Semantic versioning does not handle authentication.",
      },
    ],
    correctAnswer: 1,
    hint: "Example: 2.5.1",
    overallExplanation:
      "Semantic versioning organizes releases into major, minor, and patch updates.",
  },
  {
    question: "How does Git support CI/CD workflows?",
    answers: [
      {
        answer: "Git automatically writes application code",
        explanation: "Git tracks code but does not generate it.",
      },
      {
        answer: "Git replaces all deployment servers",
        explanation: "Git integrates with deployment systems but does not replace servers.",
      },
      {
        answer: "Git can trigger automated testing and deployment pipelines",
        explanation: "CI/CD systems often respond to Git events.",
      },
      {
        answer: "Git prevents all software bugs",
        explanation: "Git helps collaboration but cannot prevent all bugs.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about automation after commits or pushes.",
    overallExplanation:
      "Git integrates with CI/CD systems to automate testing, builds, and deployments.",
  },
  {
    question: "What is one best practice when working with Git branches?",
    answers: [
      {
        answer: "Always work directly on the main branch",
        explanation: "Working directly on main increases risk.",
      },
      {
        answer: "Never pull changes from remotes",
        explanation: "Pulling changes helps synchronize repositories.",
      },
      {
        answer: "Avoid writing commit messages",
        explanation: "Clear commit messages are important.",
      },
      {
        answer: "Use feature branches for separate work",
        explanation: "Feature branches isolate development safely.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about safer collaboration workflows.",
    overallExplanation:
      "Feature branches improve collaboration and reduce risks when developing new features.",
  },
];
