import { Box, Layers, Cpu, Server, Container, Workflow, Ship } from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section17Quiz } from "../data/quizzes/section17";

import type { SectionProps } from "../types";

export default function Section17({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={17}
      title="Virtualization & Containerization"
      subtitle={
        'Discover how Virtual Machines and Containers isolate applications, eliminate the "It works on my machine" problem, and power modern cloud-native architecture.'
      }
      icon={<Box className="w-6 h-6" />}
      accentColor="sky"
      quizId="sec-17"
      quizQuestions={section17Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Server className="w-5 h-5 text-sky-400" />
            <h2 className="text-2xl text-white font-medium">
              1. Virtualization & Virtual Machines
            </h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              Virtualization allows creating virtual versions of computing resources, enabling
              multiple operating systems to run on a single physical machine.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 text-sm">
              <div className="bg-[#0d1117] border border-white/10 p-6 rounded-2xl">
                <strong className="text-white block mb-2 text-base">Virtual Machines (VM)</strong>
                <p className="text-slate-400 mb-4">
                  A software-based computer running inside another computer. Each VM gets its own
                  allocated CPU, RAM, and Storage, and runs a{" "}
                  <strong className="text-white border-b border-white/20">
                    Full Operating System
                  </strong>
                  .
                </p>
                <ul className="text-slate-400 list-disc ml-4 space-y-1 mt-2">
                  <li>
                    <strong>Pro:</strong> Strong isolation (great for security).
                  </li>
                  <li>
                    <strong>Con:</strong> Heavyweight. Running 5 VMs means running 5 full OS
                    instances. Slower startup and high resource usage.
                  </li>
                </ul>
              </div>
              <div className="bg-[#0d1117] border border-white/10 p-6 rounded-2xl">
                <strong className="text-white block mb-2 text-base">The Hypervisor</strong>
                <p className="text-slate-400 mb-4">
                  The software that manages the VMs and allocates resources to them.
                </p>
                <ul className="text-slate-400 list-disc ml-4 space-y-1 mt-2">
                  <li>
                    <strong className="text-emerald-300">Type 1 (Bare Metal):</strong> Runs directly
                    on the physical hardware (e.g., VMware ESXi). Used by enterprises.
                  </li>
                  <li>
                    <strong className="text-blue-300">Type 2:</strong> Runs on top of a host
                    operating system (e.g., VirtualBox). Best for local testing.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Container className="w-5 h-5 text-sky-400" />
            <h2 className="text-2xl text-white font-medium">2. Containerization & Docker</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-8 pb-4 border-b border-white/5">
              Containers solve the heavy overhead of VMs. A container packages an application and
              its dependencies into a lightweight, isolated environment, but it{" "}
              <strong>shares the host operating system's kernel</strong> rather than running its own
              full OS.
            </p>

            <h4 className="text-white mt-0 font-medium mb-4">Docker Concepts</h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-8">
              <div className="bg-sky-500/5 p-5 rounded-xl border border-sky-500/20">
                <strong className="text-sky-300 flex items-center gap-2 mb-2">
                  <Layers className="w-4 h-4" /> Image
                </strong>
                <p className="text-sky-100/70">
                  A read-only template or blueprint. It contains everything needed to run: your
                  code, libraries, and runtime config.
                </p>
              </div>
              <div className="bg-emerald-500/5 p-5 rounded-xl border border-emerald-500/20">
                <strong className="text-emerald-300 flex items-center gap-2 mb-2">
                  <Cpu className="w-4 h-4" /> Container
                </strong>
                <p className="text-emerald-100/70">
                  A running instance of an Image. It executes your application inside its isolated
                  environment.
                </p>
              </div>
              <div className="bg-amber-500/5 p-5 rounded-xl border border-amber-500/20">
                <strong className="text-amber-300 flex items-center gap-2 mb-2">
                  <Box className="w-4 h-4" /> Registry
                </strong>
                <p className="text-amber-100/70">
                  A storage server to share and distribute Docker images (e.g., Docker Hub, AWS
                  ECR).
                </p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden mb-8 text-sm">
              <div className="grid grid-cols-2 bg-black/20 p-4 border-b border-white/10">
                <strong className="text-white">Virtual Machines</strong>
                <strong className="text-white">Containers</strong>
              </div>
              <div className="grid grid-cols-2 p-4 text-slate-400 gap-4">
                <ul className="list-disc ml-4 space-y-2 m-0">
                  <li>Include a full Guest OS</li>
                  <li>Heavyweight (Gigabytes)</li>
                  <li>Slower startup (Minutes)</li>
                  <li>Hardware-level isolation</li>
                </ul>
                <ul className="list-disc ml-4 space-y-2 m-0 border-l border-white/10 pl-4">
                  <li>Share the Host OS Kernel</li>
                  <li>Lightweight (Megabytes)</li>
                  <li>Fast startup (Milliseconds)</li>
                  <li>Process-level isolation</li>
                </ul>
              </div>
            </div>

            <h4 className="text-white mt-8 font-medium">Building a Container & Docker Commands</h4>
            <p className="text-sm text-slate-400 mb-4">
              A <code>Dockerfile</code> provides the step-by-step instructions. The build process
              packages the app, and the run process executes it.
            </p>
            <CodeBlock
              code={`# 1. Define the Dockerfile
FROM node:18
WORKDIR /app
COPY . .
RUN npm install
CMD ["npm", "start"]

# 2. Build the Image
docker build -t myapp .

# 3. Run the Container
docker run -p 3000:3000 myapp`}
              title="Dockerfile & CLI"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="bg-[#0d1117] p-5 rounded-xl border border-white/10 text-sm">
                <strong className="text-white block mb-2">Volumes & Persistent Data</strong>
                <p className="text-slate-400 m-0 text-xs">
                  Containers are fundamentally temporary. If a container crashes or is deleted,
                  everything inside it is wiped. To store persistent data (like databases or user
                  uploads), you map a <strong>Volume</strong>, which safely mounts a storage folder
                  from the host machine into the container.
                </p>
              </div>
              <div className="bg-[#0d1117] p-5 rounded-xl border border-white/10 text-sm">
                <strong className="text-white block mb-2">Container Security Best Practices</strong>
                <ul className="text-slate-400 m-0 text-xs list-disc ml-4 space-y-1">
                  <li>Use lightweight, minimal images (smaller attack surface).</li>
                  <li>
                    Never run your application as the <em>root</em> user inside the container.
                  </li>
                  <li>Keep base images updated to patch vulnerabilities.</li>
                  <li>Never hardcode secrets; inject them via Environment Variables.</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 bg-sky-500/10 border border-sky-500/20 p-6 rounded-2xl">
              <h4 className="text-white m-0 flex items-center gap-2 mb-4">
                <span className="text-sky-400 text-xl">💡</span> Lecturer's Insight: Docker Compose
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                While <code>docker run</code> is magical for a single container, real-world apps
                need a frontend, a backend, and a database running simultaneously. We use{" "}
                <strong>Docker Compose</strong> to write a single <code>docker-compose.yml</code>{" "}
                file that defines how ALL of these containers should start up together and how they
                should network with each other locally. It is the holy grail of local development
                environments!
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Ship className="w-5 h-5 text-sky-400" />
            <h2 className="text-2xl text-white font-medium">3. Orchestration & Kubernetes</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              When building large, cloud-native <strong>Microservices</strong>, you might have
              hundreds of containers running at once. Doing this manually is impossible.
            </p>

            <div className="bg-white/5 border border-white/10 p-5 rounded-xl text-sm mb-8">
              <strong className="text-white block mb-2">
                Monolithic vs Microservices Architecture
              </strong>
              <p className="text-slate-400 mb-3 text-xs">
                Traditionally, apps were built as a <strong>Monolith</strong> (a single large
                application). They were tightly coupled and hard to scale. Modern cloud-native apps
                use <strong>Microservices</strong>—splitting the application into small independent
                services that are loosely coupled, individually scalable, and usually deployed as
                separate containers.
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 bg-blue-500/5 border border-blue-500/20 p-6 rounded-2xl mb-8">
              <div className="w-16 h-16 shrink-0 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400">
                <Ship className="w-8 h-8" />
              </div>
              <div>
                <strong className="text-blue-300 text-lg block mb-2">Kubernetes (K8s)</strong>
                <p className="text-sm text-blue-100/70 m-0">
                  The industry-standard container orchestration platform developed by Google. It
                  automates deployment, scaling, networking, and management of containers.
                </p>
              </div>
            </div>

            <h4 className="text-white mt-0 font-medium border-b border-white/10 pb-2 mb-4">
              Kubernetes Capabilities
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <strong className="text-white block">Pods</strong>
                <p className="text-slate-400 mt-1">
                  The smallest deployable unit in K8s. A pod wraps one or more intimately connected
                  containers.
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <strong className="text-white block">Horizontal Scaling</strong>
                <p className="text-slate-400 mt-1">
                  If traffic spikes, Kubernetes automatically spins up more container replicas, and
                  load-balances the traffic between them.
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <strong className="text-white block">Self-Healing</strong>
                <p className="text-slate-400 mt-1">
                  If a container crashes or a node fails, Kubernetes instantly replaces or restarts
                  it to keep the app up.
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <strong className="text-white block">Service Discovery</strong>
                <p className="text-slate-400 mt-1">
                  Containers can securely find and talk to each other without hardcoding IP
                  addresses.
                </p>
              </div>
            </div>

            <div className="mt-8 border-l-2 border-emerald-500 pl-4 py-2 text-sm text-slate-400 bg-emerald-500/5 rounded-r-xl">
              <strong className="text-emerald-400 flex items-center gap-2 mb-1">
                <Workflow className="w-4 h-4" /> DevOps & CI/CD
              </strong>
              Containers and Kubernetes form the backbone of modern DevOps. Because a container runs
              exactly the same on a developer's laptop as it does in the production cloud, it is
              extremely easy to automate testing and deployment pipelines (CI/CD).
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
