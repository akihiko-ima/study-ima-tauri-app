import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

export default function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    setGreetMsg(await invoke("greet", { name }));
  }

  return (
    <main className="min-h-screen bg-green-100 flex flex-col justify-center items-center">
      <section className="flex flex-col items-center justify-center py-16 px-4 w-full max-w-lg bg-white/80 rounded-2xl shadow-xl mt-12 mb-8">
        <div className="mb-6">
          <img
            src="/imajoIcon.jpg"
            alt="profileImg"
            className="rounded-full shadow-lg border-4 border-green-300 w-40 h-40 object-cover mx-auto"
          />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4 tracking-tight text-center drop-shadow">
          Imajo First Tauri desktop App
        </h1>
        <p className="text-lg text-gray-700 mb-2 text-center">
          主に <span className="font-semibold text-blue-700">Python</span> /{" "}
          <span className="font-semibold text-blue-700">TypeScript</span>{" "}
          をメインに取り組んでいます。
        </p>
      </section>

      <form
        className="flex flex-col sm:flex-row items-center gap-3 bg-white/70 p-4 rounded-xl shadow-md max-w-md mx-auto"
        onSubmit={(e) => {
          e.preventDefault();
          greet();
        }}
      >
        <input
          id="greet-input"
          className="flex-1 px-4 py-2 rounded-lg border border-blue-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 outline-none transition"
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder="Enter a name..."
        />
        <button
          type="submit"
          className="px-6 py-2 rounded-lg bg-blue-500 text-white font-semibold shadow hover:bg-blue-600 transition"
        >
          Greet
        </button>
      </form>
      <p className="text-center text-blue-700 font-medium mt-4 min-h-[2em]">
        {greetMsg}
      </p>
    </main>
  );
}
