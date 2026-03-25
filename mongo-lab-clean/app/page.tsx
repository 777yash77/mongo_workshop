"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";

type Step = {
  title: string;
  description: string;
  code?: string;
};

type Section = {
  title: string;
  intro: string;
  steps: Step[];
};

const sections: Section[] = [
  {
    title: "🛠️ Setup",
    intro:
      "MongoDB is a NoSQL database where data is stored as documents. First, we install and start MongoDB.",
    steps: [
      {
        title: "Download MongoDB",
        description: "Click to download MongoDB Community Server.",
      },
      {
        title: "Start MongoDB Shell",
        description: "Opens MongoDB interactive shell.",
        code: "mongosh",
      },
      {
        title: "Create Database",
        description: "Creates or switches to a database.",
        code: "use universityDB",
      },
    ],
  },

  {
    title: "📦 Insert Data",
    intro:
      "Insert documents into collections. MongoDB automatically creates collections if they don’t exist.",
    steps: [
      {
        title: "Insert Sample Data",
        description: "Adds multiple student records.",
        code: `db.students.insertMany([
  { name: "Alex", age: 20, dept: "CSE", marks: 78 },
  { name: "Priya", age: 21, dept: "ECE", marks: 85 },
  { name: "John", age: 22, dept: "MECH", marks: 67 },
  { name: "Sara", age: 19, dept: "CSE", marks: 92 },
  { name: "David", age: 23, dept: "EEE", marks: 74 },
  { name: "Neha", age: 20, dept: "CSE", marks: 81 },
  { name: "Rahul", age: 22, dept: "ECE", marks: 88 }
])`,
      },
    ],
  },

  {
    title: "🔍 Read Queries",
    intro:
      "Read operations retrieve data using filters and operators.",
    steps: [
      {
        title: "Find All",
        description: "Returns all documents in the collection.",
        code: "db.students.find()",
      },
      {
        title: "Pretty Format",
        description: "Formats output for better readability.",
        code: "db.students.find().pretty()",
      },
      {
        title: "Marks > 80",
        description: "Finds students with marks greater than 80.",
        code: "db.students.find({ marks: { $gt: 80 } })",
      },
      {
        title: "Marks < 70",
        description: "Finds students with marks less than 70.",
        code: "db.students.find({ marks: { $lt: 70 } })",
      },
      {
        title: "AND Condition",
        description: "Students in CSE with marks > 80.",
        code: `db.students.find({
  dept: "CSE",
  marks: { $gt: 80 }
})`,
      },
      {
        title: "OR Condition",
        description: "Students from ECE or marks > 90.",
        code: `db.students.find({
  $or: [{ dept: "ECE" }, { marks: { $gt: 90 } }]
})`,
      },
      {
        title: "NOT Equal",
        description: "Students not in CSE department.",
        code: `db.students.find({ dept: { $ne: "CSE" } })`,
      },
    ],
  },

  {
    title: "✏️ Update",
    intro:
      "Update modifies existing documents using operators like $set.",
    steps: [
      {
        title: "Update One",
        description: "Updates a single document.",
        code: `db.students.updateOne(
  { name: "Alex" },
  { $set: { marks: 88 } }
)`,
      },
      {
        title: "Update Many",
        description: "Updates multiple documents.",
        code: `db.students.updateMany(
  { dept: "CSE" },
  { $set: { status: "Active" } }
)`,
      },
    ],
  },

  {
    title: "❌ Delete",
    intro:
      "Delete removes documents permanently from the collection.",
    steps: [
      {
        title: "Delete One",
        description: "Deletes a single document.",
        code: `db.students.deleteOne({ name: "John" })`,
      },
      {
        title: "Delete Many",
        description: "Deletes multiple documents.",
        code: `db.students.deleteMany({ marks: { $lt: 70 } })`,
      },
    ],
  },

  {
    title: "🚀 Advanced",
    intro:
      "Advanced queries allow sorting, grouping, and optimizing performance.",
    steps: [
      {
        title: "Sort Descending",
        description: "Sorts students by marks (highest first).",
        code: "db.students.find().sort({ marks: -1 })",
      },
      {
        title: "Limit",
        description: "Limits number of results.",
        code: "db.students.find().limit(3)",
      },
      {
        title: "Projection",
        description: "Shows only selected fields.",
        code: "db.students.find({}, { name: 1, marks: 1, _id: 0 })",
      },
      {
        title: "Count",
        description: "Counts documents.",
        code: "db.students.countDocuments()",
      },
      {
        title: "Aggregation",
        description: "Calculates average marks per department.",
        code: `db.students.aggregate([
  { $group: { _id: "$dept", avgMarks: { $avg: "$marks" } } }
])`,
      },
      {
        title: "Index",
        description: "Improves query performance.",
        code: "db.students.createIndex({ marks: 1 })",
      },
    ],
  },
];

const challenges = [
  {
    question: "Find students with marks between 70 and 90",
    answer: "db.students.find({ marks: { $gt: 70, $lt: 90 } })",
  },
  {
    question: "Find students not from ECE",
    answer: 'db.students.find({ dept: { $ne: "ECE" } })',
  },
  {
    question: "Get top 3 students",
    answer: "db.students.find().sort({ marks: -1 }).limit(3)",
  },
  {
    question: "Count students in CSE",
    answer: 'db.students.countDocuments({ dept: "CSE" })',
  },
  {
    question: "Group students by department",
    answer: `db.students.aggregate([
  { $group: { _id: "$dept", count: { $sum: 1 } } }
])`,
  },
];

export default function Home() {
  const [copied, setCopied] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [result, setResult] = useState("");
  const [current, setCurrent] = useState(0);

  const copy = (c: string, id: string) => {
    navigator.clipboard.writeText(c);
    setCopied(id);
    setTimeout(() => setCopied(null), 1000);
  };

  const checkAnswer = () => {
    if (code.replace(/\s/g, "") === challenges[current].answer.replace(/\s/g, "")) {
      setResult("✅ Correct");
    } else {
      setResult("❌ Try again");
    }
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-6xl mx-auto space-y-16">

        <h1 className="text-4xl font-bold">MongoDB Interactive Guide</h1>

        {/* DOWNLOAD BUTTON */}
        <a
  href="https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-8.2.6-signed.msi"
  className="inline-block border border-white px-5 py-2 rounded hover:bg-white hover:text-black transition"
>
  ⬇️ Download MongoDB
</a>
        {sections.map((section, sIndex) => (
          <div key={sIndex} className="space-y-6">
            <h2 className="text-2xl font-semibold">{section.title}</h2>
            <p className="text-gray-400">{section.intro}</p>

            <div className="grid md:grid-cols-2 gap-6">
              {section.steps.map((step, i) => {
                const id = `${sIndex}-${i}`;
                return (
                  <div key={id} className="border border-gray-700 p-5 rounded-xl space-y-3">
                    <div className="flex justify-between">
                      <h3>{step.title}</h3>
                      {step.code && (
                        <button
                          onClick={() => copy(step.code!, id)}
                          className="text-xs border px-2 py-1 rounded"
                        >
                          {copied === id ? "Copied" : "Copy"}
                        </button>
                      )}
                    </div>

                    <p className="text-gray-400 text-sm">{step.description}</p>

                    {step.code && (
                      <pre className="bg-black border border-gray-800 p-3 rounded text-green-400 text-sm">
                        {step.code}
                      </pre>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* CHALLENGES */}
        <div className="space-y-4">
          <h2 className="text-2xl">🔥 Challenges</h2>

          <p>{challenges[current].question}</p>

          <Editor
            height="150px"
            defaultLanguage="javascript"
            theme="vs-dark"
            value={code}
            onChange={(v) => setCode(v || "")}
          />

          <div className="flex gap-4">
            <button onClick={checkAnswer} className="border px-4 py-2 rounded">
              Run
            </button>

            <button
              onClick={() => {
                setCurrent((p) => (p + 1) % challenges.length);
                setCode("");
                setResult("");
              }}
              className="border px-4 py-2 rounded"
            >
              Next
            </button>
          </div>

          <p>{result}</p>
        </div>

      </div>
    </main>
  );
}