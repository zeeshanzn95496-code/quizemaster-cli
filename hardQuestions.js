export const hardQuestions = [
    {
        question: "1/10 What is the amortized time complexity of inserting n elements into a dynamic array (like JS push)?",
        choices: [
            { name: "O(n) per insert", value: "O(n)" },
            { name: "O(1) amortized", value: "O(1)" },
            { name: "O(log n) amortized", value: "O(log n)" }
        ],
        answer: "O(1)"
    },
    {
        question: "2/10 Which sorting algorithm is NOT stable?",
        choices: [
            { name: "Merge Sort", value: "merge" },
            { name: "Bubble Sort", value: "bubble" },
            { name: "Quick Sort", value: "quick" }
        ],
        answer: "quick"
    },
    {
        question: "3/10 In JavaScript, what does `0.1 + 0.2 === 0.3` evaluate to?",
        choices: [
            { name: "true", value: "true" },
            { name: "false", value: "false" },
            { name: "SyntaxError", value: "error" }
        ],
        answer: "false"
    },
    {
        question: "4/10 What is the maximum number of nodes in a binary tree of height h (root at height 0)?",
        choices: [
            { name: "h", value: "h" },
            { name: "2^h", value: "2^h" },
            { name: "2^(h+1) - 1", value: "2^(h+1) - 1" }
        ],
        answer: "2^(h+1) - 1"
    },
    {
        question: "5/10 Which concurrency problem occurs when two processes update the same resource without synchronization?",
        choices: [
            { name: "Deadlock", value: "deadlock" },
            { name: "Race condition", value: "race" },
            { name: "Livelock", value: "livelock" }
        ],
        answer: "race"
    },
    {
        question: "6/10 What does the 'CAP theorem' state about distributed systems?",
        choices: [
            { name: "Consistency, Availability, Partition tolerance — pick 2", value: "cap" },
            { name: "Create, Append, Purge", value: "fake" },
            { name: "Concurrency, Atomicity, Persistence", value: "wrong" }
        ],
        answer: "cap"
    },
    {
        question: "7/10 In React, what triggers a re-render of a function component?",
        choices: [
            { name: "Mutating state directly", value: "mutate" },
            { name: "State or props change via setState/parent", value: "update" },
            { name: "Calling the component function manually", value: "manual" }
        ],
        answer: "update"
    },
    {
        question: "8/10 What is the worst-case time complexity of Dijkstra's algorithm with a binary heap?",
        choices: [
            { name: "O(V^2)", value: "O(V^2)" },
            { name: "O(V + E)", value: "O(V+E)" },
            { name: "O((V + E) log V)", value: "O((V+E)logV)" }
        ],
        answer: "O((V+E)logV)"
    },
    {
        question: "9/10 Which SQL isolation level prevents dirty reads but allows non-repeatable reads?",
        choices: [
            { name: "READ UNCOMMITTED", value: "uncommitted" },
            { name: "READ COMMITTED", value: "committed" },
            { name: "SERIALIZABLE", value: "serializable" }
        ],
        answer: "committed"
    },
    {
        question: "10/10 What does the `bind()` method in JavaScript return?",
        choices: [
            { name: "A new function with bound this/args", value: "newfunc" },
            { name: "The original function mutated", value: "mutate" },
            { name: "A Promise", value: "promise" }
        ],
        answer: "newfunc"
    }
];
