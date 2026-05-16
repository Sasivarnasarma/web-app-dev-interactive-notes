import {
  KeyRound,
  ShieldCheck,
  DatabaseZap,
  RefreshCw,
  Layers,
  ServerCog,
  Cookie,
  CheckCircle2,
} from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section14Quiz } from "../data/quizzes/section14";

import type { SectionProps } from "../types";

export default function Section14({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={14}
      title="JWT & Cookie Authentication"
      subtitle="Understand how modern stateless authentication works using JSON Web Tokens (JWT). Dive into token structures, secure storage using HttpOnly cookies, and building secure Express middleware."
      icon={<KeyRound className="w-6 h-6" />}
      accentColor="indigo"
      quizId="sec-14"
      quizQuestions={section14Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <DatabaseZap className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">
              1. Stateful vs Stateless Authentication
            </h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 text-sm">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <strong className="text-white flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-emerald-400" /> Traditional Sessions (Stateful)
                </strong>
                <p className="text-slate-400 mb-4">
                  The server stores session IDs in memory or a database. The browser receives a
                  cookie with this ID.
                </p>
                <ul className="m-0 p-0 list-disc ml-4 space-y-1 text-slate-400">
                  <li>Difficult to scale across multiple servers.</li>
                  <li>Memory-intensive for the backend.</li>
                </ul>
              </div>
              <div className="bg-[#0d1117] p-6 rounded-2xl border border-indigo-500/20">
                <strong className="text-white flex items-center gap-2 mb-3">
                  <KeyRound className="w-4 h-4 text-indigo-400" /> JWT (Stateless)
                </strong>
                <p className="text-indigo-200/70 mb-4">
                  The server does NOT store session information. Instead, it signs a package of data
                  (the JWT) and gives it to the client.
                </p>
                <ul className="m-0 p-0 list-disc ml-4 space-y-1 text-indigo-200/70">
                  <li>Extremely scalable (stateless).</li>
                  <li>Perfect for REST APIs and microservices.</li>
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
            <ServerCog className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">2. The JWT Structure</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              A JSON Web Token consists of three parts separated by dots:{" "}
              <code>HEADER.PAYLOAD.SIGNATURE</code>
            </p>

            <div className="flex flex-col gap-4 text-sm font-mono break-all mb-8 bg-[#0d1117] p-6 rounded-2xl border border-white/10 text-center">
              <div className="text-rose-400 text-lg">
                eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
                <span className="text-white/30 text-base">.</span>
              </div>
              <div className="text-emerald-400 text-lg">
                eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ
                <span className="text-white/30 text-base">.</span>
              </div>
              <div className="text-blue-400 text-lg">
                SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div>
                <strong className="text-rose-400 block mb-2">1. Header</strong>
                <p className="text-slate-400">
                  Contains the token type (JWT) and the signing algorithm being used (like HMAC
                  SHA256).
                </p>
              </div>
              <div>
                <strong className="text-emerald-400 block mb-2">2. Payload (Claims)</strong>
                <p className="text-slate-400">
                  Contains the actual data: User ID, Roles, Expiration (`exp`), Issued At (`iat`).{" "}
                  <span className="text-amber-400">
                    Never put passwords or highly sensitive info here, as it's only base64 encoded!
                  </span>
                </p>
              </div>
              <div>
                <strong className="text-blue-400 block mb-2">3. Signature</strong>
                <p className="text-slate-400">
                  Protects token integrity. Created by hashing the Header + Payload + a Secret Key.
                  If anyone alters the payload, the signature breaks!
                </p>
              </div>
            </div>

            <div className="mt-8 bg-amber-500/10 border-l-4 border-amber-500 p-6 rounded-r-2xl">
              <h4 className="text-white m-0 flex items-center gap-2">
                <span className="text-amber-400 text-xl">💡</span> Lecturer's Insight: It's a
                Postcard, not an Envelope!
              </h4>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                A common beginner misconception is that JWTs are encrypted and unreadable.{" "}
                <strong>They are not.</strong> They are merely Base64Url encoded. Anyone who
                intercepts the token (or finds it in local storage) can trivially decode the Payload
                and read its contents. JWTs guarantee <em>Integrity</em> (thanks to the signature),
                but they do NOT guarantee <em>Confidentiality</em>.
              </p>
            </div>

            <div className="mt-8 bg-indigo-500/5 border border-indigo-500/20 p-6 rounded-2xl">
              <h4 className="text-indigo-300 mt-0 font-medium mb-4">The JWT Authentication Flow</h4>
              <ol className="list-decimal ml-4 space-y-2 text-sm text-slate-400 m-0">
                <li>
                  <strong>Login:</strong> User submits credentials (username/password).
                </li>
                <li>
                  <strong>Validation:</strong> Server verifies credentials against the database.
                </li>
                <li>
                  <strong>Generation:</strong> Server generates a JWT containing user claims and
                  signs it with a secret key.
                </li>
                <li>
                  <strong>Delivery:</strong> Server sends the JWT to the client.
                </li>
                <li>
                  <strong>Requests:</strong> Client includes the JWT in subsequent API requests.
                </li>
                <li>
                  <strong>Verification:</strong> Server verifies the token's validity/signature and
                  grants/denies access.
                </li>
              </ol>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <RefreshCw className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">3. Access & Refresh Tokens</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="bg-indigo-500/10 p-6 rounded-2xl border border-indigo-500/20 text-sm mb-8">
              <p className="text-indigo-200">
                A major risk with stateless tokens is that if someone steals it, they can use it
                forever. To mitigate this attack window, modern architectures use a two-token
                system.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <div className="space-y-4">
                <h4 className="text-white mt-0 border-b border-white/10 pb-2 flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-emerald-400" /> Access Tokens
                </h4>
                <ul className="text-slate-400 list-disc ml-4 space-y-2">
                  <li>
                    <strong>Short-lived</strong> (e.g., 15 minutes).
                  </li>
                  <li>Used in the actual API requests to access protected resources.</li>
                  <li>
                    Usually sent via the{" "}
                    <code className="bg-black text-amber-300 px-1 rounded">
                      Authorization: Bearer &lt;token&gt;
                    </code>{" "}
                    header in SPA apps, or as a short-lived cookie.
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0 border-b border-white/10 pb-2 flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-amber-400" /> Refresh Tokens
                </h4>
                <ul className="text-slate-400 list-disc ml-4 space-y-2">
                  <li>
                    <strong>Long-lived</strong> (e.g., 7 days or 30 days).
                  </li>
                  <li>
                    Used ONLY to request a <em>new</em> Access Token when the old one expires.
                  </li>
                  <li>
                    MUST be stored exceptionally securely, usually as an HttpOnly cookie, or stored
                    securely on the Server side (to allow revoking specific sessions).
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
            <ShieldCheck className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">4. Secure Storage & Middleware</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <h4 className="text-white mt-0 flex items-center gap-2">
              <Cookie className="w-5 h-5 text-amber-400" /> Secure Cookie Storage
            </h4>
            <p className="text-sm text-slate-400 mb-4">
              Storing a JWT Access Token in <code>localStorage</code> makes it vulnerable to XSS
              attacks (malicious JavaScript can read it). The safest place to store sensitive tokens
              is in a cookie with specific security flags:
            </p>

            <CodeBlock
              code={`res.cookie('token', token, {
  httpOnly: true,  // JavaScript CANNOT access this cookie (Prevents XSS theft)
  secure: true,    // Cookie is only sent over HTTPS
  sameSite: 'Strict' // Cookie is not sent on cross-site requests (Prevents CSRF)
});`}
              title="Express Setup"
            />

            <h4 className="text-white mt-8 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Express Authentication
              Middleware
            </h4>
            <p className="text-sm text-slate-400 mb-4">
              Middleware intercepts the request, verifies the token, and attaches the decoded user
              information to the <code>req</code> object so the route controller can use it.
            </p>

            <CodeBlock
              code={`function authMiddleware(req, res, next) {
  // 1. Get token from cookies or headers
  const token = req.cookies.token || req.headers.authorization?.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Unauthorized' });

  try {
    // 2. Verify signature & expiration
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 3. Attach user payload to request
    req.user = decoded; 
    next(); 
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or Expired token' });
  }
}`}
            />

            <div className="bg-[#0d1117] p-4 rounded-xl border border-white/10 mt-6 text-sm text-slate-400">
              <strong className="text-indigo-400 block mb-2">Role-Based Authorization</strong>
              Once <code>req.user</code> is populated by the authentication middleware, you can use
              another middleware to check if <code>req.user.role === 'admin'</code> before allowing
              access to an endpoint.
            </div>

            <h4 className="text-white mt-8 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-red-400" /> Logout & Blacklisting
            </h4>
            <p className="text-sm text-slate-400 mb-4">
              Because JWTs are stateless, the server cannot automatically "destroy" a token on
              logout. To handle logout, apps usually:{" "}
            </p>
            <ul className="text-slate-400 text-sm list-disc ml-4 space-y-2 mb-8">
              <li>Clear the HttpOnly cookie on the client side.</li>
              <li>
                Revoke/delete the <strong>Refresh Token</strong> from the database.
              </li>
              <li>
                Wait for the short-lived <strong>Access Token</strong> to expire naturally.
              </li>
              <li>
                For immediate revocation (e.g., compromised accounts), use a{" "}
                <strong>Token Blacklist</strong> on the server to store invalidated access tokens
                until they expire.
              </li>
            </ul>

            <div className="bg-rose-500/10 p-6 rounded-2xl border border-rose-500/20 text-sm">
              <h4 className="text-rose-400 mt-0 font-medium mb-3">
                Common Security Risks & Mistakes
              </h4>
              <ul className="space-y-3 text-rose-200/80 list-disc ml-4 m-0">
                <li>
                  <strong>Storing tokens unsafely:</strong> E.g., plain localStorage without XSS
                  protection.
                </li>
                <li>
                  <strong>Very long token lifetimes:</strong> Greatly increases the attack window if
                  the token is stolen.
                </li>
                <li>
                  <strong>Forgetting HTTPS:</strong> Tokens sent over normal HTTP can easily be
                  intercepted.
                </li>
                <li>
                  <strong>Weak Secret Keys:</strong> An attacker could brute-force the signature,
                  allowing them to forge their own valid admin tokens!
                </li>
              </ul>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
