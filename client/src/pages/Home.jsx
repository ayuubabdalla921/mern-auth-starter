import React from "react";
import { Link } from "react-router-dom";

const featureItems = [
  {
    title: "Secure Authentication",
    description: "Built on MongoDB and Mongoose with hashed passwords and validation out of the box.",
  },
  {
    title: "Fast Onboarding",
    description: "React + Vite on the frontend keeps the signup flow instant and delightful.",
  },
  {
    title: "Developer Friendly",
    description: "Clear API structure and Tailwind styling make customization effortless.",
  },
];

const Home = () => {
  const [isDark, setIsDark] = React.useState(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  React.useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/10 via-transparent to-emerald-500/20 dark:from-indigo-500/30 dark:to-emerald-500/40"
        aria-hidden="true"
      />

      <div className="mx-auto flex w-full max-w-6xl justify-end px-6 py-6">
        <button
          type="button"
          onClick={() => setIsDark((prev) => !prev)}
          className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-indigo-400 hover:text-indigo-500 dark:border-slate-700 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
        >
          {isDark ? "Light mode" : "Dark mode"}
        </button>
      </div>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-12 lg:flex-row lg:items-center lg:gap-20">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-slate-900 dark:bg-white/10 dark:text-slate-100">
            MERN Starter Kit
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Launch your auth experience with confidence.
          </h1>

          <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
            A modern login and registration template for MERN stacks, blending clean design with production-ready best
            practices. Tailwind CSS keeps the UI consistent while MongoDB and Express handle the heavy lifting.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-700"
            >
              Start onboarding
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-500 dark:border-slate-700 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
            >
              Access your account
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {featureItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white/70 p-6 shadow-sm shadow-slate-900/5 backdrop-blur dark:border-slate-700/60 dark:bg-slate-900/60 dark:shadow-black/30"
              >
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md rounded-3xl border border-slate-200/70 bg-white/70 p-6 shadow-xl shadow-indigo-500/10 backdrop-blur dark:border-slate-700/60 dark:bg-slate-900/40 dark:shadow-black/40">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Next steps</p>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Get started quickly</h2>
            </div>
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-200">
              3 min setup
            </span>
          </div>
          <ol className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500 text-xs font-semibold text-white">
                1
              </span>
              Create your account with the signup flow tailored for modern projects.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500 text-xs font-semibold text-white">
                2
              </span>
              Confirm the login experience and wire it to your private dashboard routes.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500 text-xs font-semibold text-white">
                3
              </span>
              Customize Tailwind tokens to align the brand while keeping accessibility in check.
            </li>
          </ol>
        </div>
      </main>
    </div>
  );
};

export default Home;
