import {
  Cuboid,
  Box,
  Boxes,
  Network,
  ServerCrash,
  Layers,
  ArrowRightLeft,
  Radio,
  LayoutTemplate,
} from "lucide-react";
import { Reveal } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section19Quiz } from "../data/quizzes/section19";

import type { SectionProps } from "../types";

export default function Section19({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={19}
      title="Software Architecture Styles"
      subtitle="Learn the high-level structures of software systems: how components are organized, how they talk to each other, and how different architectures scale."
      icon={<Cuboid className="w-6 h-6" />}
      accentColor="fuchsia"
      quizId="sec-19"
      quizQuestions={section19Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <LayoutTemplate className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">1. Monoliths vs. Microservices</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              Software Architecture defines the high-level design, organization, and interactions
              within an application. The two most debated overall styles are the Monolith and
              Microservices.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-sm">
              <div className="bg-[#0d1117] border border-white/10 p-6 rounded-2xl">
                <strong className="text-white flex items-center gap-2 mb-3">
                  <Box className="w-4 h-4 text-emerald-400" /> Monolithic Architecture
                </strong>
                <p className="text-slate-400 mb-4 text-xs">
                  All components (Auth, Billing, Search) are combined into a single, unified
                  codebase and deployed together as one big unit.
                </p>
                <ul className="text-slate-400 list-disc ml-4 space-y-1 text-xs">
                  <li>
                    <strong>Pros:</strong> Simple to develop initially. Easy to deploy and test.
                  </li>
                  <li>
                    <strong>Cons:</strong> Tightly coupled. Scales poorly (must scale the whole app,
                    not just the busy parts). Hard to maintain as it grows large.
                  </li>
                </ul>
              </div>
              <div className="bg-[#0d1117] border border-white/10 p-6 rounded-2xl">
                <strong className="text-white flex items-center gap-2 mb-3">
                  <Boxes className="w-4 h-4 text-fuchsia-400" /> Microservices Architecture
                </strong>
                <p className="text-slate-400 mb-4 text-xs">
                  The application is split into small, independently deployable, and loosely coupled
                  services that communicate over a network.
                </p>
                <ul className="text-slate-400 list-disc ml-4 space-y-1 text-xs">
                  <li>
                    <strong>Pros:</strong> Independent scaling. Teams can use different tech stacks.
                    Fault isolation.
                  </li>
                  <li>
                    <strong>Cons:</strong> Highly complex distributed system. Tricky debugging.
                    Network latency overhead.
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-5 rounded-xl text-sm">
              <strong className="text-white block mb-2">When to use what?</strong>
              <p className="text-slate-400 m-0 text-xs">
                Startups and MVPs usually start with a Monolith because it is fast. When the user
                base grows and teams get too large for one codebase, they organically split it into
                Microservices to scale.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Layers className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">
              2. Structural Patterns: Layered & MVC
            </h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6 border-b border-white/5 pb-6">
              Within a single application (or service), you need structural patterns to organize the
              code. The two most common are Layered Architecture and MVC.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                <strong className="text-white block mb-2 border-b border-white/10 pb-2">
                  Layered Architecture
                </strong>
                <p className="text-slate-400 mb-2 mt-2 text-xs">
                  Organizes the code into horizontal slices mapping to technical responsibilities.
                </p>
                <ul className="text-slate-400 list-disc ml-4 space-y-1 m-0 text-xs">
                  <li>
                    <strong>Presentation Layer:</strong> UI & HTTP requests (e.g.
                    React/Controllers).
                  </li>
                  <li>
                    <strong>Business Logic Layer:</strong> Core rules, calculations, workflows.
                  </li>
                  <li>
                    <strong>Data Access Layer:</strong> Database interactions (SQL, ORM).
                  </li>
                </ul>
              </div>

              <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                <strong className="text-white block mb-2 border-b border-white/10 pb-2">
                  Client-Server Architecture
                </strong>
                <p className="text-slate-400 mb-2 mt-2 text-xs">
                  Separates the system into two distinct parts that communicate over a network.
                </p>
                <ul className="text-slate-400 list-disc ml-4 space-y-1 m-0 text-xs">
                  <li>
                    <strong>Client:</strong> Handles user interface, display logic, and user input
                    (e.g., Browser, Mobile App).
                  </li>
                  <li>
                    <strong>Server:</strong> Handles business logic, database access,
                    authentication, and APIs.
                  </li>
                </ul>
              </div>

              <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                <strong className="text-white block mb-2 border-b border-white/10 pb-2">
                  MVC (Model-View-Controller)
                </strong>
                <p className="text-slate-400 mb-2 mt-2 text-xs">
                  Separates concerns primarily regarding the User Interface and Data.
                </p>
                <ul className="text-slate-400 list-disc ml-4 space-y-1 m-0 text-xs">
                  <li>
                    <strong>Model:</strong> Data, database logic, and rules.
                  </li>
                  <li>
                    <strong>View:</strong> The visual UI sent to the user.
                  </li>
                  <li>
                    <strong>Controller:</strong> Handles user requests, coordinates the Model, and
                    returns the View.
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
            <Network className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">3. Distributed Communication & REST</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              In a distributed system (like Client-Server or Microservices), components need to talk
              to each other over the network.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-sm">
              <div className="bg-[#0d1117] border-l-2 border-fuchsia-500 p-5 rounded-r-xl">
                <strong className="text-white flex items-center gap-2 mb-2">
                  <ArrowRightLeft className="w-4 h-4 text-fuchsia-400" /> Synchronous Communication
                  (REST)
                </strong>
                <p className="text-slate-400 mb-2 text-xs">
                  Immediate response expected. The sender stops and waits for a reply.
                </p>
                <strong className="text-white text-xs mt-3 block">
                  REST (Representational State Transfer)
                </strong>
                <p className="text-slate-400 text-xs mt-1">
                  A common stateless architecture style for web APIs. Everything is treated as a
                  "Resource" accessible via standard HTTP methods (GET, POST).
                </p>
              </div>

              <div className="bg-[#0d1117] border-l-2 border-amber-500 p-5 rounded-r-xl">
                <strong className="text-white flex items-center gap-2 mb-2">
                  <Radio className="w-4 h-4 text-amber-400" /> Asynchronous Communication (Events)
                </strong>
                <p className="text-slate-400 mb-2 text-xs">
                  The sender fires off a message and moves on without waiting. Often utilizes a{" "}
                  <strong>Message Queue</strong> (like RabbitMQ or Kafka).
                </p>
                <strong className="text-white text-xs mt-3 block">Event-Driven Architecture</strong>
                <p className="text-slate-400 text-xs mt-1">
                  Systems react asynchronously to "Events" (significant occurrences like
                  "UserRegistered"). Promotes massive loose coupling and high scalability.
                </p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-sm">
              <strong className="text-white block mb-4 border-b border-white/10 pb-2">
                Microservice Architecture Concepts
              </strong>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <strong className="text-sky-300 block mb-1">API Gateway</strong>
                  <p className="text-slate-400 text-xs m-0">
                    A centralized entry point for Microservices handling routing, authentication,
                    rate limiting, and logging, instead of the client calling 5 different services
                    directly.
                  </p>
                </div>
                <div>
                  <strong className="text-rose-300 block mb-1">
                    <ServerCrash className="w-4 h-4 inline-block mr-1" /> Fault Tolerance
                  </strong>
                  <p className="text-slate-400 text-xs m-0">
                    The ability of the system to continue operating (maybe in a degraded state) even
                    if some internal microservices or components fail entirely.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#0d1117] border border-white/10 p-6 rounded-2xl mt-8">
              <strong className="text-fuchsia-300 block mb-4 border-b border-white/10 pb-2">
                Common Architecture Mistakes
              </strong>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <strong className="text-white block">Premature Microservices</strong>
                  <p className="text-slate-400 text-xs mt-1">
                    Overengineering small systems. Starting with microservices before hitting scale
                    issues adds unnecessary complexity.
                  </p>
                </div>
                <div>
                  <strong className="text-white block">Tight Coupling</strong>
                  <p className="text-slate-400 text-xs mt-1">
                    Making components too dependent on each other, which makes the system difficult
                    to maintain and scale independently.
                  </p>
                </div>
                <div>
                  <strong className="text-white block">Poor Scalability Planning</strong>
                  <p className="text-slate-400 text-xs mt-1">
                    Failing to design for growth, leading to performance bottlenecks when user
                    traffic increases.
                  </p>
                </div>
                <div>
                  <strong className="text-white block">Ignoring Monitoring</strong>
                  <p className="text-slate-400 text-xs mt-1">
                    Not implementing logging and monitoring early on, making troubleshooting in
                    distributed systems extremely difficult.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-fuchsia-500/10 border border-fuchsia-500/20 p-6 rounded-2xl">
              <h4 className="text-white m-0 flex items-center gap-2 mb-4">
                <span className="text-fuchsia-400 text-xl">💡</span> Lecturer's Insight: Shared
                Databases are the Root of All Microservice Evil
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                If you split your app into 10 Microservices but they all still talk to the exact
                same massive Central Database, you have not built Microservices. You have built a{" "}
                <strong>Distributed Monolith</strong>, which has the complexity of Microservices but
                the scaling bottlenecks of a Monolith. In a strict microservices architecture,{" "}
                <strong>every service must encapsulate its own private database</strong> that no
                other service is allowed to query directly!
              </p>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
