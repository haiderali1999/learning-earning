import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What percentage of bugs could Airbnb have prevented with TypeScript?",
    options: ["15%", "25%", "38%", "50%"],
    correctAnswer: 2,
    explanation: "Airbnb reported that 38% of bugs could have been prevented by using TypeScript, demonstrating its significant impact on code quality."
  },
  {
    id: 2,
    question: "What is the main benefit of TypeScript's type system?",
    options: [
      "It makes code run faster",
      "It catches errors at compile time before they reach production",
      "It reduces file size",
      "It works only with React"
    ],
    correctAnswer: 1,
    explanation: "TypeScript's biggest advantage is catching errors during development (compile time) rather than in production (runtime), preventing bugs before users see them."
  },
  {
    id: 3,
    question: "Which of these is NOT a benefit of TypeScript?",
    options: [
      "Better autocomplete in your editor",
      "Self-documenting code through types",
      "Faster runtime performance",
      "Easier refactoring"
    ],
    correctAnswer: 2,
    explanation: "TypeScript compiles to JavaScript, so there's no runtime performance difference. Its benefits are all during development: better tooling, documentation, and error prevention."
  },
  {
    id: 4,
    question: "What happens when you try to pass the wrong type to a TypeScript function?",
    options: [
      "The code runs but with a warning",
      "TypeScript shows an error before compilation",
      "It automatically converts the type",
      "Nothing, TypeScript ignores it"
    ],
    correctAnswer: 1,
    explanation: "TypeScript will show a compilation error immediately when types don't match, preventing the code from being built until the error is fixed."
  },
  {
    id: 5,
    question: "Why is TypeScript described as 'making your editor a superpower'?",
    options: [
      "It makes your code colorful",
      "It provides intelligent autocomplete and shows all available methods/properties",
      "It automatically writes code for you",
      "It makes your computer faster"
    ],
    correctAnswer: 1,
    explanation: "TypeScript enables rich IDE features like IntelliSense, showing exactly what methods and properties are available, making development much faster and reducing errors."
  }
];

export default function WhyTypeScriptLesson() {
  return (
    <LessonLayout
      title="Why TypeScript? The Real Power"
      description="Understand why TypeScript is not optional anymore"
      duration="5 min"
      category="Fundamentals"
      nextLesson={{ title: "Type Annotations & Type Inference", href: "/lessons/type-annotations" }}
    >
      <div className="prose max-w-none">
        <h2 className="text-2xl font-bold mt-8 mb-4">The Problem JavaScript Developers Face Every Day</h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          Imagine you're 3 months into a project. You call a function that worked fine yesterday. 
          Today, it crashes in production. Why? Someone changed the function parameter structure and forgot to update the 47 places it's called.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          <strong>This is JavaScript's biggest weakness:</strong> No way to catch these errors until runtime (when users see them).
        </p>

        <CodeBlock title="❌ JavaScript - The Silent Killer">
{`// This looks fine...
function getUserEmail(user) {
  return user.email.toLowerCase();
}

// Someone changes the data structure
const user = { emailAddress: "JOHN@EXAMPLE.COM" }; // Changed!

// This crashes in production ☠️
getUserEmail(user); // TypeError: Cannot read property 'toLowerCase' of undefined`}
        </CodeBlock>

        <CodeBlock title="✅ TypeScript - Catches It Immediately">
{`// Define the structure
interface User {
  email: string;
}

function getUserEmail(user: User): string {
  return user.email.toLowerCase();
}

// TypeScript ERROR before you even run!
const user = { emailAddress: "JOHN@EXAMPLE.COM" };
getUserEmail(user); 
// ❌ ERROR: Argument of type '{ emailAddress: string; }' 
//    is not assignable to parameter of type 'User'`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">The 5 Superpowers TypeScript Gives You</h2>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 my-6">
          <h3 className="text-xl font-bold mb-3 text-blue-900">1. 🛡️ Catch Bugs Before They Happen</h3>
          <p className="text-gray-700">
            95% of bugs in JavaScript are type-related. TypeScript eliminates them at compile time. 
            No more "undefined is not a function" in production.
          </p>
        </div>

        <div className="bg-green-50 border-l-4 border-green-500 p-6 my-6">
          <h3 className="text-xl font-bold mb-3 text-green-900">2. 🚀 Autocomplete Like Magic</h3>
          <p className="text-gray-700">
            Your editor knows EXACTLY what properties exist. Type a dot and see every method/property available. 
            Coding becomes 10x faster. This alone is worth switching.
          </p>
        </div>

        <div className="bg-purple-50 border-l-4 border-purple-500 p-6 my-6">
          <h3 className="text-xl font-bold mb-3 text-purple-900">3. 📚 Self-Documenting Code</h3>
          <p className="text-gray-700">
            Types ARE documentation. Look at a function signature and instantly know what it needs and returns. 
            No more digging through code or outdated README files.
          </p>
        </div>

        <div className="bg-orange-50 border-l-4 border-orange-500 p-6 my-6">
          <h3 className="text-xl font-bold mb-3 text-orange-900">4. 🔄 Refactor Fearlessly</h3>
          <p className="text-gray-700">
            Change a function? TypeScript shows you EVERY place that needs updating. 
            Rename a property? It updates everywhere instantly. No manual searching.
          </p>
        </div>

        <div className="bg-red-50 border-l-4 border-red-500 p-6 my-6">
          <h3 className="text-xl font-bold mb-3 text-red-900">5. 🤝 Team Collaboration</h3>
          <p className="text-gray-700">
            Your teammate can't pass wrong data to your functions. The compiler enforces your contracts. 
            Code reviews become easier. Integration becomes smoother.
          </p>
        </div>

        <h2 className="text-2xl font-bold mt-12 mb-4">Real-World Impact</h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          Airbnb reported that <strong>38% of bugs could have been prevented</strong> by TypeScript.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          At Google, TypeScript reduced production bugs by over <strong>15%</strong>.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          Companies like Slack, Asana, and Microsoft (obviously) use TypeScript for everything.
        </p>

        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3">🎯 Key Takeaway</h3>
          <p className="text-gray-800 text-lg">
            TypeScript is not "extra work". It's an investment that pays back 10x by catching bugs early, 
            making your code self-documenting, and turning your editor into a superpower.
          </p>
          <p className="text-gray-800 text-lg mt-3 font-semibold">
            Once you experience it, going back to plain JavaScript feels like coding blindfolded.
          </p>
        </div>

        <h2 className="text-2xl font-bold mt-12 mb-4">What You'll Learn Next</h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          Now that you understand WHY TypeScript is essential, let's learn HOW to use it. 
          Next lesson: Type Annotations & Type Inference - the foundation of everything.
        </p>

        <Quiz questions={quizQuestions} title="Lesson 1 Quiz" lessonId="why-typescript" />
      </div>
    </LessonLayout>
  );
}
