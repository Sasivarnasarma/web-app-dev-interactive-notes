import {
  Cloud,
  Server,
  Database,
  Activity,
  ShieldCheck,
  Box,
  Boxes,
  Lock,
  AppWindow,
  Cpu,
} from "lucide-react";
import { Reveal } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section18Quiz } from "../data/quizzes/section18";

import type { SectionProps } from "../types";

export default function Section18({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={18}
      title="Cloud Computing"
      subtitle="Learn how delivering computing services over the internet changed software engineering, removing physical hardware maintenance and enabling massive rapid elasticity."
      icon={<Cloud className="w-6 h-6" />}
      accentColor="amber"
      quizId="sec-18"
      quizQuestions={section18Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Server className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">1. Cloud Service Models</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6 border-b border-white/5 pb-6">
              Cloud computing delivers computing resources (servers, storage, databases) over the
              internet with <strong>Rapid Elasticity</strong> (scaling on-demand) and{" "}
              <strong>Measured Service</strong> (Pay-as-you-go). It removes the upfront capital cost
              of manual, local hardware.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <strong className="text-amber-400 flex items-center gap-2 mb-3 border-b border-white/10 pb-2">
                  <Cpu className="w-4 h-4" /> IaaS
                </strong>
                <p className="text-sm text-slate-300 font-medium mb-1">
                  Infrastructure as a Service
                </p>
                <p className="text-xs text-slate-400">
                  Provides raw virtualized infrastructure (virtual machines, storage). Provider
                  manages physical hardware; YOU manage the OS, runtime, and apps.
                  <br />
                  <br />
                  <em>Examples: AWS EC2, Azure VMs, Google Compute Engine.</em>
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <strong className="text-emerald-400 flex items-center gap-2 mb-3 border-b border-white/10 pb-2">
                  <Box className="w-4 h-4" /> PaaS
                </strong>
                <p className="text-sm text-slate-300 font-medium mb-1">Platform as a Service</p>
                <p className="text-xs text-slate-400">
                  Provides a platform for deployment. Provider manages the OS and runtime; YOU just
                  write and deploy code.
                  <br />
                  <br />
                  <em>Examples: Heroku, Render, AWS Elastic Beanstalk.</em>
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <strong className="text-blue-400 flex items-center gap-2 mb-3 border-b border-white/10 pb-2">
                  <AppWindow className="w-4 h-4" /> SaaS
                </strong>
                <p className="text-sm text-slate-300 font-medium mb-1">Software as a Service</p>
                <p className="text-xs text-slate-400">
                  Fully managed applications running in the browser. Provider manages everything
                  (Infrastructure, OS, App). No installation required.
                  <br />
                  <br />
                  <em>Examples: Gmail, Slack, Google Docs.</em>
                </p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-sm">
              <strong className="text-white block mb-4 border-b border-white/10 pb-2">
                Cloud Deployment Models
              </strong>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <strong className="text-sky-300">Public Cloud</strong>
                  <p className="text-slate-400 text-xs mt-1">
                    Infrastructure shared among many customers over the internet. Cost-effective and
                    highly scalable (AWS, Azure, GCP).
                  </p>
                </div>
                <div>
                  <strong className="text-rose-300">Private Cloud</strong>
                  <p className="text-slate-400 text-xs mt-1">
                    Dedicated infrastructure for one organization. Higher cost, but gives greater
                    control and privacy.
                  </p>
                </div>
                <div>
                  <strong className="text-purple-300">Hybrid Cloud</strong>
                  <p className="text-slate-400 text-xs mt-1">
                    Combines Public and Private clouds. Offers the best of both worlds (e.g. strict
                    data locally, web app on public).
                  </p>
                </div>
                <div>
                  <strong className="text-fuchsia-300">Multi-Cloud</strong>
                  <p className="text-slate-400 text-xs mt-1">
                    Uses multiple public cloud providers (e.g. AWS + Azure) to reduce vendor lock-in
                    and increase reliability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Activity className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">2. Cloud Architecture & Serverless</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-sm">
              <div className="bg-[#0d1117] border border-white/10 p-5 rounded-xl">
                <strong className="text-white block mb-2">High Availability & Auto-Scaling</strong>
                <p className="text-slate-400 m-0">
                  <strong>Auto-scaling</strong> adjusts your server count dynamically based on
                  traffic. Combined with <strong>Load Balancing</strong> and multi-region
                  redundancy, this ensures <strong>High Availability</strong> (keeping systems
                  reliable and accessible with minimal downtime).
                </p>
              </div>
              <div className="bg-[#0d1117] border border-white/10 p-5 rounded-xl">
                <strong className="text-white block mb-2">Object Storage vs Block Storage</strong>
                <ul className="text-slate-400 m-0 list-disc ml-4 space-y-2">
                  <li>
                    <strong>Object Storage (e.g., AWS S3):</strong> Perfect for storing vast amounts
                    of unstructured files like images, videos, or backups.
                  </li>
                  <li>
                    <strong>Block Storage:</strong> Behaves like a raw hard drive attached to a VM,
                    used for OS disks and databases.
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-amber-500/10 p-6 rounded-2xl border border-amber-500/20 text-sm">
              <strong className="text-amber-300 text-lg flex items-center gap-2 mb-3">
                <Boxes className="w-5 h-5" /> Serverless Computing (FaaS)
              </strong>
              <p className="text-amber-100/80 mb-3">
                In <strong>Serverless</strong> architecture, developers focus PURELY on the code.
                You do not provision or manage any servers. The provider runs your code on-demand in
                tiny, ephemeral execution environments.
              </p>
              <ul className="text-amber-100/60 list-disc ml-4 space-y-1">
                <li>
                  <strong>Function as a Service (FaaS):</strong> E.g., AWS Lambda, Azure Functions.
                </li>
                <li>
                  <strong>True Auto-scaling:</strong> Scales up from 0 to 10,000 instantly.
                </li>
                <li>
                  <strong>Cost Efficiency:</strong> You only pay for the exact milliseconds your
                  code is executing.
                </li>
              </ul>
            </div>

            <div className="mt-8 bg-amber-500/10 border-l-4 border-amber-500 p-6 rounded-r-2xl">
              <h4 className="text-white m-0 flex items-center gap-2">
                <span className="text-amber-400 text-xl">💡</span> Lecturer's Insight: The "Cold
                Start" Problem
              </h4>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                Serverless functions (like AWS Lambda) are incredibly cheap because they shut down
                entirely when nobody is using them. However, when the first request comes in after a
                period of inactivity, the cloud provider literally has to boot up a micro-container
                to run your code. This booting process causes a delay known as a{" "}
                <strong>Cold Start</strong>. If your app requires strictly real-time latency (like a
                multiplayer game), pure serverless might not be the best choice!
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">3. Cloud Security & DevOps</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="bg-indigo-500/10 border border-indigo-500/20 p-6 rounded-2xl mb-8">
              <strong className="text-indigo-300 block mb-2">
                The Shared Responsibility Model
              </strong>
              <p className="text-sm text-indigo-100/80 m-0">
                In the cloud, security is shared. The <strong>Cloud Provider</strong> secures the
                physical infrastructure, data centers, and base networks. The{" "}
                <strong>Customer (You)</strong> is responsible for securing your application,
                customer data, and properly managing access configurations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm mb-8">
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                <strong className="text-white flex items-center gap-2 mb-2">
                  <Lock className="w-4 h-4 text-rose-400" /> IAM
                </strong>
                <p className="text-slate-400 m-0 text-xs">
                  <strong>Identity and Access Management:</strong> Systems used to control user
                  permissions, authentication, and authorization to specific cloud resources.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                <strong className="text-white flex items-center gap-2 mb-2">
                  <Database className="w-4 h-4 text-emerald-400" /> IaC
                </strong>
                <p className="text-slate-400 m-0 text-xs">
                  <strong>Infrastructure as Code:</strong> Utilizing tools like Terraform to manage
                  and provision your cloud infrastructure via automated code.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                <strong className="text-white flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-cyan-400" /> Monitoring & Logging
                </strong>
                <p className="text-slate-400 m-0 text-xs">
                  <strong>Monitoring:</strong> Tracking CPU, memory, errors and latency.{" "}
                  <strong>Logging:</strong> Helps strictly with troubleshooting, security analysis
                  and tracking user flow.
                </p>
              </div>
            </div>

            <div className="mt-8 border-l-2 border-slate-500 pl-4 py-2 text-sm text-slate-400 bg-white/5 rounded-r-xl">
              <strong className="text-white block mb-1">Beware: Vendor Lock-in</strong>
              Dependence on a single cloud provider (using all their proprietary tools like DynamoDB
              or specific FaaS setups) makes migrating to another cloud later extremely difficult.
              Building <strong>Cloud-Native Applications</strong> with <strong>Containers</strong>{" "}
              helps reduce strict vendor lock-in!
            </div>

            <div className="bg-[#0d1117] border border-white/10 p-6 rounded-2xl mt-8">
              <strong className="text-amber-300 block mb-4 border-b border-white/10 pb-2">
                Common Cloud Challenges & Best Practices
              </strong>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <strong className="text-white block">Cost Optimization</strong>
                  <p className="text-slate-400 text-xs mt-1">
                    Pay-as-you-go can get expensive if left unchecked. Use auto-scaling, reserved
                    instances, and strict resource monitoring to manage expenses.
                  </p>
                </div>
                <div>
                  <strong className="text-white block">Disaster Recovery</strong>
                  <p className="text-slate-400 text-xs mt-1">
                    Cloud providers offer geographic redundancy (deploying in multiple regions). If
                    one datacenter goes down, traffic seamlessly routes to another.
                  </p>
                </div>
                <div>
                  <strong className="text-white block">Compliance & Security Risks</strong>
                  <p className="text-slate-400 text-xs mt-1">
                    Misconfigurations (like a public S3 bucket) often expose data. Organizations
                    must strictly follow legal regulations (GDPR, HIPAA) when storing data in the
                    cloud.
                  </p>
                </div>
                <div>
                  <strong className="text-white block">Downtime Risks</strong>
                  <p className="text-slate-400 text-xs mt-1">
                    Even massive cloud providers experience outages. Relying heavily on cloud
                    infrastructure means their downtime temporarily becomes your downtime.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
