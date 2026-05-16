import {
  GitBranch,
  GitCommit,
  GitMerge,
  FileCode2,
  History,
  GitPullRequest,
  ArrowDownToLine,
  ArrowUpFromLine,
  Github,
  Tags,
} from "lucide-react";
import { Reveal } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section20Quiz } from "../data/quizzes/section20";

import type { SectionProps } from "../types";

export default function Section20({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={20}
      title="Git & Version Control"
      subtitle="Learn the foundational tool used by almost every software engineer to track code history, collaborate with teams, and power automated DevOps pipelines."
      icon={<GitBranch className="w-6 h-6" />}
      accentColor="orange"
      quizId="sec-20"
      quizQuestions={section20Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <History className="w-5 h-5 text-orange-400" />
            <h2 className="text-2xl text-white font-medium">1. What is Version Control & Git?</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              <strong>Version Control</strong> is a system that records changes to a file or set of
              files over time so that you can recall specific versions later.
              <strong> Git</strong> is the most widely used{" "}
              <em>Distributed Version Control System (DVCS)</em>, originally created by Linus
              Torvalds. "Distributed" means every developer has a full, independent local copy of
              the repository and its entire history.
            </p>

            <div className="bg-[#0d1117] border border-white/10 p-6 rounded-2xl mb-8">
              <strong className="text-white block mb-4 border-b border-white/10 pb-2">
                The Basic Workflow
              </strong>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <strong className="text-sky-300 block">
                    <FileCode2 className="w-4 h-4 inline-block mr-1" /> Modify
                  </strong>
                  <p className="text-slate-400 text-xs mt-1">
                    You change files in your Working Directory.
                  </p>
                </div>
                <div>
                  <strong className="text-amber-300 block">
                    <FileCode2 className="w-4 h-4 inline-block mr-1" /> Stage
                  </strong>
                  <p className="text-slate-400 text-xs mt-1">
                    You selectively add modified files to the Staging area (using{" "}
                    <code>git add</code>) preparing for the next commit.
                  </p>
                </div>
                <div>
                  <strong className="text-emerald-300 block">
                    <GitCommit className="w-4 h-4 inline-block mr-1" /> Commit
                  </strong>
                  <p className="text-slate-400 text-xs mt-1">
                    You permanently store this snapshot in your local history (using{" "}
                    <code>git commit</code>).
                  </p>
                </div>
                <div>
                  <strong className="text-rose-300 block">
                    <ArrowUpFromLine className="w-4 h-4 inline-block mr-1" /> Push
                  </strong>
                  <p className="text-slate-400 text-xs mt-1">
                    You upload your local branch updates to a remote repository (like GitHub).
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl text-sm">
                <strong className="text-white block mb-2 border-b border-white/10 pb-2">
                  Top Setup Commands
                </strong>
                <ul className="text-slate-400 list-disc ml-4 space-y-2 m-0 text-xs">
                  <li>
                    <code className="text-orange-300 bg-orange-400/10 px-1 py-0.5 rounded">
                      git clone [url]
                    </code>
                    : Downloads an existing repo.
                  </li>
                  <li>
                    <code className="text-orange-300 bg-orange-400/10 px-1 py-0.5 rounded">
                      git init
                    </code>
                    : Initializes a new tracking repository in your current folder (creates the
                    hidden <code>.git</code> folder).
                  </li>
                  <li>
                    <code className="text-orange-300 bg-orange-400/10 px-1 py-0.5 rounded">
                      git remote add origin [url]
                    </code>
                    : Connects a local repo to a remote server.
                  </li>
                  <li>
                    <code className="text-orange-300 bg-orange-400/10 px-1 py-0.5 rounded">
                      git status
                    </code>
                    : Shows what files are modified, staged, or completely untracked.
                  </li>
                  <li>
                    <code className="text-orange-300 bg-orange-400/10 px-1 py-0.5 rounded">
                      git add .
                    </code>
                    : Adds all modified and new files to the Staging area.
                  </li>
                  <li>
                    <code className="text-orange-300 bg-orange-400/10 px-1 py-0.5 rounded">
                      git commit -m "msg"
                    </code>
                    : Saves the staged snapshot securely to local history.
                  </li>
                </ul>
              </div>

              <div className="bg-white/5 border border-white/10 p-5 rounded-xl text-sm">
                <strong className="text-white block mb-2 border-b border-white/10 pb-2">
                  History & Undoing
                </strong>
                <ul className="text-slate-400 list-disc ml-4 space-y-2 m-0 text-xs">
                  <li>
                    <code className="text-orange-300 bg-orange-400/10 px-1 py-0.5 rounded">
                      git log
                    </code>
                    : Displays commit history, authors, and dates.
                  </li>
                  <li>
                    <code className="text-orange-300 bg-orange-400/10 px-1 py-0.5 rounded">
                      git diff
                    </code>
                    : Shows the exact lines added or removed.
                  </li>
                  <li>
                    <code className="text-orange-300 bg-orange-400/10 px-1 py-0.5 rounded">
                      git reset
                    </code>
                    : Moves repository state backward (can modify history).
                  </li>
                  <li>
                    <code className="text-orange-300 bg-orange-400/10 px-1 py-0.5 rounded">
                      git revert [id]
                    </code>
                    : Safely creates a <em>new</em> commit that reverses exactly what a previous
                    commit did.
                  </li>
                  <li>
                    <code className="text-orange-300 bg-orange-400/10 px-1 py-0.5 rounded">
                      git stash
                    </code>
                    : Temporarily saves unfinished work so you can switch branches quickly.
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
            <GitBranch className="w-5 h-5 text-orange-400" />
            <h2 className="text-2xl text-white font-medium">2. Branches, Merging, and Conflicts</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              A <strong>Branch</strong> is an independent line of development. The primary stable
              branch is usually called <code>main</code> or <code>master</code>. When building a new
              feature, developers will create a "feature branch," do the work there, and then{" "}
              <strong>Merge</strong> it back into main when done.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm mb-8">
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                <strong className="text-white flex items-center gap-2 mb-2">
                  <GitBranch className="w-4 h-4 text-emerald-400" /> Branching Commands & Strategies
                </strong>
                <p className="text-slate-400 text-xs leading-relaxed mb-3">
                  Create a new branch: <code>git branch [name]</code> <br />
                  Switch to it: <code>git checkout [name]</code> or <code>git switch [name]</code>{" "}
                  <br />
                  <em>Shortcut:</em> <code>git checkout -b [name]</code> creates AND switches
                  instantly.
                </p>
                <strong className="text-white text-xs block mb-1">Common Workflows:</strong>
                <ul className="text-slate-400 list-disc ml-4 space-y-1 m-0 text-xs">
                  <li>
                    <strong>Feature Branching:</strong> Each feature uses a separate branch, merged
                    into main when done.
                  </li>
                  <li>
                    <strong>Git Flow:</strong> Uses specific branches for main, develop, features,
                    releases, and hotfixes. Better for large teams.
                  </li>
                  <li>
                    <strong>Trunk-Based Development:</strong> Developers frequently merge small
                    updates directly into the main branch.
                  </li>
                </ul>
              </div>

              <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                <strong className="text-white flex items-center gap-2 mb-2">
                  <GitMerge className="w-4 h-4 text-rose-400" /> Merging & Conflicts
                </strong>
                <p className="text-slate-400 text-xs leading-relaxed mb-3">
                  <code>git merge [branch]</code> combines the history of that branch into your
                  current branch. <br />A <strong>Merge Conflict</strong> occurs when Git cannot
                  automatically resolve competing changes (e.g., you and a teammate edited the exact
                  same line of code). You must manually edit the file to fix it.
                </p>
                <div className="bg-rose-500/10 p-3 rounded-lg border border-rose-500/20 text-xs">
                  <strong className="text-rose-300 block mb-1">
                    CRITICAL: The .gitignore file
                  </strong>
                  <p className="text-rose-100/80 m-0">
                    This file tells Git what NOT to track. Ensure you ignore{" "}
                    <code>node_modules/</code> and <code>.env</code> files holding your{" "}
                    <strong>API Keys and Secrets</strong>. Never commit secrets to a repo!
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
            <Github className="w-5 h-5 text-orange-400" />
            <h2 className="text-2xl text-white font-medium">
              3. Collaboration: Remotes, GitHub & CI/CD
            </h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6 font-medium">
              Git is the tool running on your terminal. GitHub is the cloud platform that hosts Git
              repositories so teams can collaborate.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-sm">
              <div className="bg-[#0d1117] border-t-2 border-orange-500 p-5 rounded-b-xl">
                <strong className="text-white flex items-center gap-2 mb-2">
                  <ArrowDownToLine className="w-4 h-4 text-orange-400" /> Fetch vs Pull
                </strong>
                <p className="text-slate-400 mb-2 text-xs">
                  <code>git fetch</code> strictly downloads updates from the remote repository to
                  your local machine, but <strong>does not merge them</strong>.
                </p>
                <p className="text-slate-400 text-xs m-0">
                  <code>git pull</code> = <code>git fetch</code> + <code>git merge</code>. It
                  downloads updates AND immediately tries to merge them into your current branch.
                </p>
              </div>

              <div className="bg-[#0d1117] border-t-2 border-indigo-500 p-5 rounded-b-xl">
                <strong className="text-white flex items-center gap-2 mb-2">
                  <GitPullRequest className="w-4 h-4 text-indigo-400" /> Pull Requests & Open Source
                </strong>
                <p className="text-slate-400 mb-2 text-xs">
                  Instead of pushing directly to main, teams use{" "}
                  <strong>Pull Requests (PRs)</strong> inside GitHub.
                </p>
                <p className="text-slate-400 text-xs m-0 mb-2">
                  A PR is a request for a teammate to review your feature branch code before it gets
                  merged. It is the core of modern Code Review and Open Source Contribution.
                </p>
                <p className="text-slate-400 text-xs m-0">
                  <strong>Forking:</strong> In open source, you usually don't have write access to a
                  repo. You <em>fork</em> it (create a personal copy), make changes, and open a PR
                  to the original repo.
                </p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-sm">
              <strong className="text-white block mb-4 border-b border-white/10 pb-2">
                DevOps & Tracking
              </strong>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <strong className="text-sky-300 block mb-1">CI/CD & GitHub Actions</strong>
                  <p className="text-slate-400 text-xs m-0">
                    Modern development uses Git to trigger automation. When you push to{" "}
                    <code>main</code>, GitHub Actions can automatically run your tests, build your
                    project, and deploy it to a server.
                  </p>
                </div>
                <div>
                  <strong className="text-emerald-300 block mb-1">
                    <Tags className="w-4 h-4 inline-block mr-1" /> Semantic Versioning
                  </strong>
                  <p className="text-slate-400 text-xs m-0">
                    A standardized system for numbering releases (e.g. <code>2.5.1</code>). <br />
                    Format is <strong>MAJOR.MINOR.PATCH</strong>. <br />
                    MAJOR = Breaking changes. MINOR = New features. PATCH = Bug fixes.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-orange-500/10 border-l-4 border-orange-500 p-6 rounded-r-2xl">
              <h4 className="text-white m-0 flex items-center gap-2">
                <span className="text-orange-400 text-xl">💡</span> Lecturer's Insight: Force Push
                with Caution!
              </h4>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                You will eventually learn commands like <code>git rebase</code> or ways to rewrite
                Git history. If you've rewritten history locally, you might have to{" "}
                <code>git push --force</code> to overwrite the cloud repository.{" "}
                <strong>Never force push to a shared branch (like main)</strong>. You will overwrite
                and delete your coworkers' work, and you will not have a fun time explaining it to
                the Engineering Manager!
              </p>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
