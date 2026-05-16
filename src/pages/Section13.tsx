import {
  ShieldAlert,
  Shield,
  Lock,
  EyeOff,
  ServerCrash,
  AlertTriangle,
  FileWarning,
  Fingerprint,
  Terminal,
  Code2,
} from "lucide-react";
import { Reveal } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section13Quiz } from "../data/quizzes/section13";

import type { SectionProps } from "../types";

export default function Section13({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={13}
      title="Web Security Fundamentals"
      subtitle="Protect applications, users, and data from attacks and unauthorized access. Master the CIA Triad, understand the OWASP Top 10, and learn how to defend against modern cyber threats."
      icon={<ShieldAlert className="w-6 h-6" />}
      accentColor="red"
      quizId="sec-13"
      quizQuestions={section13Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-red-400" />
            <h2 className="text-2xl text-white font-medium">1. The CIA Triad & Identity</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              Web security focuses on protecting systems, data, and users. The core goals are
              represented by the <strong>CIA Triad</strong>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-sm">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <EyeOff className="w-4 h-4 text-emerald-400" />
                  <strong className="text-emerald-400">Confidentiality</strong>
                </div>
                <p className="text-slate-400">
                  Preventing unauthorized data access. Only authorized users can see sensitive info
                  (e.g., passwords, bank details).
                </p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-4 h-4 text-blue-400" />
                  <strong className="text-blue-400">Integrity</strong>
                </div>
                <p className="text-slate-400">
                  Preventing unauthorized modification. Ensuring data cannot be tampered with
                  illegally.
                </p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <ServerCrash className="w-4 h-4 text-amber-400" />
                  <strong className="text-amber-400">Availability</strong>
                </div>
                <p className="text-slate-400">
                  Ensuring systems remain accessible and resilient against attacks trying to take
                  them offline.
                </p>
              </div>
            </div>

            <h4 className="text-white border-b border-red-500/20 pb-2 mb-4">
              Authentication vs Authorization
            </h4>
            <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6">
              <ul className="m-0 p-0 list-none space-y-4">
                <li>
                  <strong className="text-red-400 flex items-center gap-2 mb-1">
                    <Fingerprint className="w-4 h-4" /> Authentication
                  </strong>
                  <span className="text-sm text-slate-400 block">
                    Verifying user identity. <em>"Who are you?"</em> (e.g., username/password login,
                    biometric, OTP, JWT).
                  </span>
                </li>
                <li className="border-t border-white/5 pt-4">
                  <strong className="text-indigo-400 flex items-center gap-2 mb-1">
                    <Shield className="w-4 h-4" /> Authorization & Access Control
                  </strong>
                  <span className="text-sm text-slate-400 block">
                    Determining what an authenticated user is allowed to access.{" "}
                    <em>"What can you do?"</em> (e.g., Admin vs Customer permissions).
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-red-400" />
            <h2 className="text-2xl text-white font-medium">2. OWASP Top 10: Injection Attacks</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              The <strong>OWASP</strong> (Open Worldwide Application Security Project) Top 10 lists
              the most critical web security risks. Beyond Injection, it highlights issues like{" "}
              <strong>Broken Authentication</strong>, <strong>Security Misconfiguration</strong>,
              and <strong>Sensitive Data Exposure</strong>. One of the most catastrophic is{" "}
              <strong>Injection</strong>, which occurs when untrusted user input is interpreted as
              executable commands.
            </p>

            <h4 className="text-rose-400 mt-0">SQL Injection (SQLi)</h4>
            <p className="text-sm text-slate-400 mb-4">
              Occurs when an attacker inserts malicious SQL code into an application's input field,
              allowing them to bypass logins, read databases, and even delete records.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-8">
              <div className="space-y-4">
                <strong className="text-red-400 flex items-center gap-2 px-4 py-2 bg-red-500/10 rounded-t-xl border-b border-red-500/20 text-sm">
                  <AlertTriangle className="w-4 h-4" /> Vulnerable Query
                </strong>
                <div className="bg-[#0d1117] p-4 rounded-b-xl border border-white/10 -mt-4 text-sm font-mono text-slate-300">
                  <span className="text-purple-400">const</span> query =<br />
                  <span className="text-amber-300">\`SELECT * FROM users</span>
                  <br />
                  <span className="text-amber-300">WHERE user='</span>
                  <span className="text-white bg-red-500/20 px-1">{"${username}"}</span>
                  <span className="text-amber-300">'</span>
                  <br />
                  <span className="text-amber-300">AND pass='</span>
                  <span className="text-white bg-red-500/20 px-1">{"${password}"}</span>
                  <span className="text-amber-300">'\`</span>;
                </div>
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                  <p className="text-xs text-slate-400 mb-2">
                    If an attacker inputs{" "}
                    <code className="text-amber-400 bg-black px-1 py-0.5 rounded">' OR '1'='1</code>{" "}
                    as the password, the resulting SQL is:
                  </p>
                  <code className="text-xs text-rose-400 block bg-black border border-rose-500/30 p-2 rounded">
                    WHERE pass='' OR '1'='1'
                  </code>
                  <p className="text-xs text-rose-400 mt-2 font-bold">
                    This is ALWAYS TRUE, bypassing the login!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <strong className="text-emerald-400 flex items-center gap-2 px-4 py-2 bg-emerald-500/10 rounded-t-xl border-b border-emerald-500/20 text-sm">
                  <Shield className="w-4 h-4" /> The Fix: Parameterized Queries
                </strong>
                <div className="bg-[#0d1117] p-4 rounded-b-xl border border-white/10 -mt-4 text-sm font-mono text-slate-300">
                  db.<span className="text-blue-300">query</span>(<br />
                  &nbsp;&nbsp;
                  <span className="text-amber-300">'SELECT * FROM users WHERE id = ?'</span>,<br />
                  &nbsp;&nbsp;[<span className="text-white">id</span>]<br />
                  );
                </div>
                <div className="text-xs text-slate-400 bg-white/5 border border-white/10 p-4 rounded-xl space-y-3">
                  <p>
                    Also known as Prepared Statements. This safely separates the SQL command from
                    the user data, ensuring input is treated purely as data, never as executable
                    code.
                  </p>
                  <hr className="border-white/10" />
                  <ul className="list-disc ml-3 space-y-1">
                    <li>
                      <strong>Input Validation:</strong> Reject suspicious data before it reaches
                      the database.
                    </li>
                    <li>
                      <strong>Input Sanitization:</strong> Clean dangerous characters or content in
                      the backend.
                    </li>
                    <li>
                      <strong>Least Privilege:</strong> Only grant the database user the minimum
                      required permissions necessary to run the app.
                    </li>
                  </ul>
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
            <Code2 className="w-5 h-5 text-red-400" />
            <h2 className="text-2xl text-white font-medium">3. XSS and CSRF Attacks</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="mb-12">
              <h4 className="text-indigo-400 mt-0 flex items-center gap-2">
                <FileWarning className="w-5 h-5" /> Cross-Site Scripting (XSS)
              </h4>
              <p className="text-sm text-slate-400 mb-6">
                Occurs when malicious scripts execute <strong>inside another user's browser</strong>
                . Attackers inject JavaScript to steal cookies, session tokens, or modify the page.
                The target is the browser, not the server.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="bg-white/5 p-5 rounded-2xl border border-rose-500/20 border-l-4 border-l-rose-500">
                  <strong className="text-white block mb-2">Stored vs Reflected vs DOM</strong>
                  <ul className="m-0 p-0 list-none space-y-2 opacity-80">
                    <li>
                      <strong>Stored:</strong> Script saved permanently in DB (e.g., malicious
                      comment).
                    </li>
                    <li>
                      <strong>Reflected:</strong> Script comes from URL request parameter.
                    </li>
                    <li>
                      <strong>DOM-Based:</strong> Occurs entirely inside browser-side JavaScript
                      manipulating strings.
                    </li>
                  </ul>
                </div>
                <div className="bg-white/5 p-5 rounded-2xl border border-emerald-500/20 border-l-4 border-l-emerald-500">
                  <strong className="text-white block mb-2">Prevention</strong>
                  <ul className="m-0 p-0 list-none space-y-2 opacity-80">
                    <li>
                      Avoid dangerous JS props like{" "}
                      <code className="text-rose-400 bg-rose-900/30 px-1 rounded">innerHTML</code>.
                      Use <code>textContent</code>.
                    </li>
                    <li>
                      Use <strong>Content Security Policy (CSP)</strong> to restrict script
                      execution.
                    </li>
                    <li>Escape output & use HttpOnly cookies.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-amber-400 mt-0 flex items-center gap-2">
                <ServerCrash className="w-5 h-5" /> Cross-Site Request Forgery (CSRF)
              </h4>
              <p className="text-sm text-slate-400 mb-6">
                Tricks an <em>authenticated</em> user into executing unintended actions on a site
                they are currently logged into. It works because browsers automatically include
                authentication cookies in cross-site requests.
              </p>

              <div className="bg-[#0d1117] p-6 rounded-2xl border border-white/10 text-sm">
                <strong className="text-white mb-2 block">How to Prevent CSRF:</strong>
                <ul className="space-y-2 text-slate-400 m-0">
                  <li>
                    <strong>CSRF Tokens:</strong> Server generates a unique, unpredictable token.
                    Without it, requests are rejected.
                  </li>
                  <li>
                    <strong>SameSite Cookies:</strong> Instructs the browser to severely restrict
                    cross-site cookie sending.
                  </li>
                  <li>
                    <strong>Re-authentication:</strong> Asking for the password again before
                    sensitive actions (like deleting an account).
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
            <Lock className="w-5 h-5 text-red-400" />
            <h2 className="text-2xl text-white font-medium">
              4. Network & Infrastructure Security
            </h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-4">
                <h4 className="text-rose-400 mt-0">DoS and DDoS</h4>
                <p className="text-sm text-slate-400">
                  <strong>Denial of Service</strong> attacks attempt to crush system availability by
                  overwhelming servers or networks with garbage traffic.
                </p>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-sm">
                  <span className="text-white font-medium">DDoS (Distributed):</span> The attack
                  originates from multiple systems simultaneously (often a botnet), making it much
                  harder to block.
                </div>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mt-4">
                  Prevention
                </p>
                <ul className="text-sm text-slate-400 list-none p-0 m-0 space-y-1">
                  <li>— Rate Limiting</li>
                  <li>— Firewalls & CDNs</li>
                  <li>— Load Balancers</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-emerald-400 mt-0">HTTPS and TLS</h4>
                <p className="text-sm text-slate-400">
                  Plain HTTP is deeply insecure. HTTPS is HTTP over{" "}
                  <strong>TLS/SSL Encryption</strong>.
                </p>
                <div className="bg-[#0d1117] p-4 rounded-xl border border-white/10 text-xs text-slate-400">
                  <strong className="text-indigo-400 block mb-2 text-sm">
                    The TLS Handshake Process:
                  </strong>
                  Uses <em>Asymmetric encryption</em> strictly during the handshake to verify the
                  server certificate and generate keys, then switching to fast{" "}
                  <em>Symmetric encryption</em> for communication.
                  <ol className="mt-2 list-decimal ml-4 space-y-1">
                    <li>
                      <strong>Client Hello:</strong> Browser contacts server.
                    </li>
                    <li>
                      <strong>Server Certificate:</strong> Server sends cert/public key.
                    </li>
                    <li>
                      <strong>Key Exchange:</strong> Secure session key is generated.
                    </li>
                    <li>
                      <strong>Secure Comm:</strong> Symmetric encryption begins.
                    </li>
                  </ol>
                </div>
              </div>
            </div>

            <div className="mb-8 bg-rose-500/10 border border-rose-500/20 p-6 rounded-2xl">
              <h4 className="text-white m-0 flex items-center gap-2 mb-4">
                <span className="text-rose-400 text-xl">💡</span> Lecturer's Insight: Rule #1 of Web
                Security
              </h4>
              <p className="leading-relaxed font-bold text-center text-lg uppercase tracking-wider text-rose-300 my-6">
                "NEVER TRUST THE CLIENT."
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                Anything coming from the browser—form inputs, URL parameters, cookies, HTTP
                headers—can be easily modified by an attacker using tools like Burp Suite or
                Postman.{" "}
                <strong>
                  Frontend validation is for UX (User Experience). Backend validation is for
                  Security.
                </strong>{" "}
                If you validate an email format in React, you MUST validate it again in Express.
              </p>
            </div>

            <div className="bg-indigo-500/10 p-6 rounded-2xl border border-indigo-500/20 text-sm">
              <h4 className="text-white mt-0 font-medium mb-3">
                Passwords, Sessions & Configurations
              </h4>
              <ul className="space-y-3 text-indigo-100 list-disc ml-4">
                <li>
                  <strong>Password Hashing:</strong> Passwords must NEVER be stored in plain text.
                  They must be hashed (using bcrypt/Argon2) into irreversible, fixed-length values.{" "}
                  <strong>Salting</strong> (adding random data before hashing) prevents rainbow
                  table attacks.
                </li>
                <li>
                  <strong className="text-white">Session Security:</strong> Treat user sessions
                  securely via critical cookie settings:
                  <ul className="list-[circle] ml-5 mt-1 space-y-1 text-slate-400">
                    <li>
                      <code className="text-amber-400">HttpOnly</code>: Prevents JS from reading the
                      cookie.
                    </li>
                    <li>
                      <code className="text-amber-400">Secure</code>: Forces HTTPS only.
                    </li>
                    <li>
                      <code className="text-amber-400">SameSite</code>: Reduces the risk of CSRF.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Security Misconfigurations:</strong> One of the most common
                  vulnerabilities. Originates from leaving default admin passwords unchanged,
                  enabling debug mode in production, or running severely outdated, unpatched
                  software.
                </li>
                <li>
                  <strong>MFA & Monitoring:</strong> Adding Multi-Factor Authentication (MFA)
                  requires additional verification points, and logging/monitoring detects anomalies
                  like repeated failed logins.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
