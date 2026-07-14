/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestQuestion } from './testGenerator';

// Exact questions for Python for Beginners (Course 1)
export const PYTHON_MODULE_QUESTIONS: Record<string, TestQuestion[]> = {
  "Getting Started": [
    {
      id: "c1_m1_q1",
      question: "Which symbol is used for a single-line comment in Python?",
      options: {
        A: "//",
        B: "#",
        C: "<!-- -->",
        D: "**"
      },
      correct: "B",
      explanation: "Python uses the '#' symbol to start a single-line comment."
    },
    {
      id: "c1_m1_q2",
      question: "What is the correct file extension for a Python file?",
      options: {
        A: ".py",
        B: ".pt",
        C: ".python",
        D: ".pyt"
      },
      correct: "A",
      explanation: "Python files are saved with the '.py' file extension."
    },
    {
      id: "c1_m1_q3",
      question: "Which function is used to display output on the screen?",
      options: {
        A: "echo()",
        B: "printf()",
        C: "print()",
        D: "display()"
      },
      correct: "C",
      explanation: "The print() function is the standard built-in function to output text to the console."
    },
    {
      id: "c1_m1_q4",
      question: "Python is an example of which type of language?",
      options: {
        A: "Compiled only",
        B: "Interpreted",
        C: "Assembly",
        D: "Markup"
      },
      correct: "B",
      explanation: "Python is designed as an interpreted high-level language."
    },
    {
      id: "c1_m1_q5",
      question: "Which of the following is a valid Python variable name?",
      options: {
        A: "2value",
        B: "value_2",
        C: "value-2",
        D: "value 2"
      },
      correct: "B",
      explanation: "Variable names in Python can contain letters, numbers, and underscores but cannot start with a number or contain spaces/dashes."
    },
    {
      id: "c1_m1_q6",
      question: "What does the input() function return by default?",
      options: {
        A: "Integer",
        B: "Float",
        C: "String",
        D: "Boolean"
      },
      correct: "C",
      explanation: "The input() function always reads user input as a string."
    },
    {
      id: "c1_m1_q7",
      question: "Which company originally created Python?",
      options: {
        A: "Microsoft",
        B: "Guido van Rossum created it independently",
        C: "Google",
        D: "Apple"
      },
      correct: "B",
      explanation: "Guido van Rossum created Python in the late 1980s as an open-source project."
    },
    {
      id: "c1_m1_q8",
      question: "Which of these is used to install external Python packages?",
      options: {
        A: "npm",
        B: "pip",
        C: "gem",
        D: "cargo"
      },
      correct: "B",
      explanation: "'pip' is the package installer for Python packages."
    },
    {
      id: "c1_m1_q9",
      question: "Python is case-sensitive. Which pair is treated as different variables?",
      options: {
        A: "age and age",
        B: "Age and age",
        C: "age and AGE (both same value)",
        D: "None, Python is case-insensitive"
      },
      correct: "B",
      explanation: "Python is strictly case-sensitive, meaning 'Age' and 'age' are distinct identifiers."
    },
    {
      id: "c1_m1_q10",
      question: "What keyword is used to define a variable's type explicitly in Python?",
      options: {
        A: "int",
        B: "var",
        C: "Python does not require explicit type declaration",
        D: "let"
      },
      correct: "C",
      explanation: "Python is dynamically typed and does not require explicit type declaration for variables."
    }
  ],
  "Core Logic": [
    {
      id: "c1_m2_q1",
      question: "Which keyword starts a conditional statement in Python?",
      options: {
        A: "when",
        B: "if",
        C: "check",
        D: "cond"
      },
      correct: "B",
      explanation: "'if' is the keyword used to start conditional blocks."
    },
    {
      id: "c1_m2_q2",
      question: "Which loop is used when the number of iterations is known in advance?",
      options: {
        A: "while",
        B: "for",
        C: "do-while",
        D: "loop"
      },
      correct: "B",
      explanation: "'for' loops are used for iterating over a sequence (such as a list, tuple, or range) when the iteration count is known."
    },
    {
      id: "c1_m2_q3",
      question: "What does the 'elif' keyword mean?",
      options: {
        A: "else if",
        B: "end if",
        C: "exit if",
        D: "else final"
      },
      correct: "A",
      explanation: "'elif' is the short form of 'else if' in Python."
    },
    {
      id: "c1_m2_q4",
      question: "Which operator is used for equality comparison in Python?",
      options: {
        A: "=",
        B: "==",
        C: "===",
        D: "eq"
      },
      correct: "B",
      explanation: "'==' compares values for equality, whereas '=' is the assignment operator."
    },
    {
      id: "c1_m2_q5",
      question: "What will 'break' do inside a loop?",
      options: {
        A: "Skip current iteration",
        B: "Exit the loop entirely",
        C: "Restart the loop",
        D: "Pause the loop"
      },
      correct: "B",
      explanation: "The 'break' statement terminates the current loop immediately."
    },
    {
      id: "c1_m2_q6",
      question: "What does 'continue' do inside a loop?",
      options: {
        A: "Ends the loop",
        B: "Skips to the next iteration",
        C: "Restarts the program",
        D: "Throws an error"
      },
      correct: "B",
      explanation: "'continue' skips the rest of the current iteration and goes to the next."
    },
    {
      id: "c1_m2_q7",
      question: "Which logical operator returns True only if both conditions are True?",
      options: {
        A: "or",
        B: "not",
        C: "and",
        D: "xor"
      },
      correct: "C",
      explanation: "The 'and' operator returns True only if both operands evaluate to True."
    },
    {
      id: "c1_m2_q8",
      question: "What is the output of 5 % 2 in Python?",
      options: {
        A: "2.5",
        B: "1",
        C: "0",
        D: "2"
      },
      correct: "B",
      explanation: "'%' is the modulo operator which returns the remainder of division."
    },
    {
      id: "c1_m2_q9",
      question: "Which of these is a valid while loop condition to run forever?",
      options: {
        A: "while False:",
        B: "while 0:",
        C: "while True:",
        D: "while None:"
      },
      correct: "C",
      explanation: "'while True:' sets up an infinite loop because the condition remains permanently True."
    },
    {
      id: "c1_m2_q10",
      question: "What does the 'pass' statement do?",
      options: {
        A: "Skips the entire program",
        B: "Acts as a placeholder that does nothing",
        C: "Passes a value to a function",
        D: "Ends a loop"
      },
      correct: "B",
      explanation: "'pass' is a null statement used as a placeholder when syntactic structure is required but no action is needed."
    }
  ],
  "Data Structures": [
    {
      id: "c1_m3_q1",
      question: "Which data structure allows duplicate values and is ordered?",
      options: {
        A: "Set",
        B: "List",
        C: "Dictionary keys",
        D: "Frozenset"
      },
      correct: "B",
      explanation: "Python lists are ordered collections that allow duplicates."
    },
    {
      id: "c1_m3_q2",
      question: "Which data structure stores key-value pairs?",
      options: {
        A: "List",
        B: "Tuple",
        C: "Dictionary",
        D: "Set"
      },
      correct: "C",
      explanation: "Dictionaries store data as key-value pairs."
    },
    {
      id: "c1_m3_q3",
      question: "Which of these is immutable in Python?",
      options: {
        A: "List",
        B: "Dictionary",
        C: "Tuple",
        D: "Set"
      },
      correct: "C",
      explanation: "Tuples are immutable, ordered sequences."
    },
    {
      id: "c1_m3_q4",
      question: "How do you access the first element of a list called 'items'?",
      options: {
        A: "items(0)",
        B: "items[1]",
        C: "items[0]",
        D: "items.first()"
      },
      correct: "C",
      explanation: "Python lists are zero-indexed, accessed via square brackets like items[0]."
    },
    {
      id: "c1_m3_q5",
      question: "Which method adds an item to the end of a list?",
      options: {
        A: "add()",
        B: "append()",
        C: "insert()",
        D: "push()"
      },
      correct: "B",
      explanation: "The '.append()' method appends an element to the end of a list."
    },
    {
      id: "c1_m3_q6",
      question: "Which data structure does not allow duplicate values?",
      options: {
        A: "List",
        B: "Tuple",
        C: "Set",
        D: "String"
      },
      correct: "C",
      explanation: "A set is an unordered collection of unique elements."
    },
    {
      id: "c1_m3_q7",
      question: "What is the correct syntax to create an empty dictionary?",
      options: {
        A: "{}",
        B: "[]",
        C: "()",
        D: "dict[]"
      },
      correct: "A",
      explanation: "Curly braces '{}' create an empty dictionary, or you can use dict()."
    },
    {
      id: "c1_m3_q8",
      question: "Which method removes and returns the last item of a list?",
      options: {
        A: "remove()",
        B: "pop()",
        C: "delete()",
        D: "discard()"
      },
      correct: "B",
      explanation: "The '.pop()' method removes and returns the item at the given index (or the last item if no index is specified)."
    },
    {
      id: "c1_m3_q9",
      question: "How do you find the number of elements in a list called 'data'?",
      options: {
        A: "data.size()",
        B: "count(data)",
        C: "len(data)",
        D: "data.length"
      },
      correct: "C",
      explanation: "The built-in len() function returns the number of items in a collection."
    },
    {
      id: "c1_m3_q10",
      question: "Which of the following correctly creates a tuple?",
      options: {
        A: "(1, 2, 3)",
        B: "[1, 2, 3]",
        C: "{1, 2, 3}",
        D: "<1, 2, 3>"
      },
      correct: "A",
      explanation: "Tuples are defined using parentheses."
    }
  ],
  "Functions & Modules": [
    {
      id: "c1_m4_q1",
      question: "Which keyword is used to define a function in Python?",
      options: {
        A: "function",
        B: "def",
        C: "func",
        D: "define"
      },
      correct: "B",
      explanation: "The 'def' keyword introduces a function definition."
    },
    {
      id: "c1_m4_q2",
      question: "What keyword is used to return a value from a function?",
      options: {
        A: "return",
        B: "yield only",
        C: "output",
        D: "give"
      },
      correct: "A",
      explanation: "'return' sends a value back from the function to the caller."
    },
    {
      id: "c1_m4_q3",
      question: "Which statement is used to bring in code from another Python file?",
      options: {
        A: "include",
        B: "import",
        C: "require",
        D: "using"
      },
      correct: "B",
      explanation: "'import' is used to load modules or packages."
    },
    {
      id: "c1_m4_q4",
      question: "What are default parameter values used for?",
      options: {
        A: "To make a parameter mandatory",
        B: "To provide a fallback value if none is passed",
        C: "To delete a parameter",
        D: "To rename a function"
      },
      correct: "B",
      explanation: "Default arguments fallback to their predefined value if the caller doesn't specify them."
    },
    {
      id: "c1_m4_q5",
      question: "What does *args allow a function to accept?",
      options: {
        A: "A fixed number of arguments",
        B: "A variable number of positional arguments",
        C: "Only keyword arguments",
        D: "No arguments"
      },
      correct: "B",
      explanation: "'*args' packs dynamic positional arguments into a tuple."
    },
    {
      id: "c1_m4_q6",
      question: "Which of these correctly calls a function named greet with no arguments?",
      options: {
        A: "greet",
        B: "call greet()",
        C: "greet()",
        D: "run greet"
      },
      correct: "C",
      explanation: "Parentheses are used to execute/call a function in Python."
    },
    {
      id: "c1_m4_q7",
      question: "What is a module in Python?",
      options: {
        A: "A single Python statement",
        B: "A file containing Python code that can be imported",
        C: "A type of loop",
        D: "A built-in data type"
      },
      correct: "B",
      explanation: "A module is simply a file containing Python definitions and statements."
    },
    {
      id: "c1_m4_q8",
      question: "What does the 'as' keyword do when importing, e.g. 'import numpy as np'?",
      options: {
        A: "Deletes the module",
        B: "Creates an alias for the module",
        C: "Runs the module immediately",
        D: "Converts the module to a string"
      },
      correct: "B",
      explanation: "'as' defines an alias/local name for the imported module."
    },
    {
      id: "c1_m4_q9",
      question: "What is returned by a function that has no explicit return statement?",
      options: {
        A: "0",
        B: "An error",
        C: "None",
        D: "An empty string"
      },
      correct: "C",
      explanation: "In Python, functions without a return statement implicitly return 'None'."
    },
    {
      id: "c1_m4_q10",
      question: "Which of the following is true about local variables inside a function?",
      options: {
        A: "They can be accessed outside the function",
        B: "They only exist within that function's scope",
        C: "They must be declared as global",
        D: "They are shared across all functions"
      },
      correct: "B",
      explanation: "Local variables are limited to the scope of the function in which they are defined."
    }
  ],
  "File Handling & Errors": [
    {
      id: "c1_m5_q1",
      question: "Which function is used to open a file in Python?",
      options: {
        A: "file()",
        B: "open()",
        C: "read()",
        D: "load()"
      },
      correct: "B",
      explanation: "open() returns a file object for file reading, writing, or appending."
    },
    {
      id: "c1_m5_q2",
      question: "Which mode opens a file for writing and overwrites existing content?",
      options: {
        A: "'r'",
        B: "'a'",
        C: "'w'",
        D: "'x' only"
      },
      correct: "C",
      explanation: "'w' mode opens a file for writing, overwriting existing files or creating new ones."
    },
    {
      id: "c1_m5_q3",
      question: "Which block is used to catch exceptions in Python?",
      options: {
        A: "catch",
        B: "except",
        C: "rescue",
        D: "handle"
      },
      correct: "B",
      explanation: "Python uses 'try...except' blocks to handle runtime exceptions."
    },
    {
      id: "c1_m5_q4",
      question: "What does the 'finally' block guarantee?",
      options: {
        A: "It only runs if an error occurs",
        B: "It always runs, error or not",
        C: "It never runs",
        D: "It replaces the try block"
      },
      correct: "B",
      explanation: "The 'finally' block executes regardless of whether an exception occurred."
    },
    {
      id: "c1_m5_q5",
      question: "Which method closes an open file?",
      options: {
        A: "file.end()",
        B: "file.close()",
        C: "file.stop()",
        D: "file.exit()"
      },
      correct: "B",
      explanation: "Calling .close() flushes and closes a file object."
    },
    {
      id: "c1_m5_q6",
      question: "What type of error occurs when dividing by zero?",
      options: {
        A: "ValueError",
        B: "ZeroDivisionError",
        C: "TypeError",
        D: "IndexError"
      },
      correct: "B",
      explanation: "Dividing any number by zero raises a ZeroDivisionError."
    },
    {
      id: "c1_m5_q7",
      question: "Which statement is used to manually raise an exception?",
      options: {
        A: "throw",
        B: "raise",
        C: "error",
        D: "except"
      },
      correct: "B",
      explanation: "The 'raise' keyword allows you to manually trigger exceptions."
    },
    {
      id: "c1_m5_q8",
      question: "What does 'with open(...) as f' automatically handle?",
      options: {
        A: "Formatting the file",
        B: "Automatically closing the file",
        C: "Deleting the file",
        D: "Compressing the file"
      },
      correct: "B",
      explanation: "Using 'with' establishes a context manager that safely auto-closes files on exit."
    },
    {
      id: "c1_m5_q9",
      question: "Which error occurs when accessing a list index that doesn't exist?",
      options: {
        A: "KeyError",
        B: "IndexError",
        C: "NameError",
        D: "TypeError"
      },
      correct: "B",
      explanation: "Attempting to access an index outside the list's valid bounds raises an IndexError."
    },
    {
      id: "c1_m5_q10",
      question: "What does 'except Exception as e' allow you to do?",
      options: {
        A: "Ignore all errors silently",
        B: "Capture the error details in variable e",
        C: "Stop the program permanently",
        D: "Restart the program"
      },
      correct: "B",
      explanation: "It catches exceptions and binds the error object to the variable 'e'."
    }
  ],
  "Mini Projects": [
    {
      id: "c1_m6_q1",
      question: "In a to-do list console app, which data structure is most suitable to store tasks in order?",
      options: {
        A: "Set",
        B: "List",
        C: "Dictionary keys only",
        D: "Tuple"
      },
      correct: "B",
      explanation: "Lists preserve order and let you append or delete items, making them perfect for task tracks."
    },
    {
      id: "c1_m6_q2",
      question: "For a simple calculator project, which construct helps choose between add, subtract, multiply?",
      options: {
        A: "for loop",
        B: "if-elif-else",
        C: "try block alone",
        D: "class only"
      },
      correct: "B",
      explanation: "If-elif-else blocks route numeric execution to different operations based on selected symbols."
    },
    {
      id: "c1_m6_q3",
      question: "In a password generator project, which module is commonly used for randomness?",
      options: {
        A: "math",
        B: "random",
        C: "os",
        D: "sys"
      },
      correct: "B",
      explanation: "Python's 'random' module offers functions to select characters or shuffle sequences."
    },
    {
      id: "c1_m6_q4",
      question: "Which approach is best to persist a mini project's data between runs?",
      options: {
        A: "Keep it in a variable only",
        B: "Save it to a file (like JSON or text)",
        C: "Print it and forget it",
        D: "Store it in a comment"
      },
      correct: "B",
      explanation: "File handling allows variables to be written out, avoiding data loss when the terminal session ends."
    },
    {
      id: "c1_m6_q5",
      question: "In a quiz application, what is the best way to track the score across questions?",
      options: {
        A: "Re-declare the score in every function",
        B: "Use a variable that updates as questions are answered",
        C: "Print the score before starting",
        D: "Use a fixed constant"
      },
      correct: "B",
      explanation: "An accumulator variable is incremented on every correct response."
    },
    {
      id: "c1_m6_q6",
      question: "Why is input validation important in a mini project like a number guessing game?",
      options: {
        A: "It's not important",
        B: "It prevents crashes from unexpected input",
        C: "It slows the program down unnecessarily",
        D: "It's only for large projects"
      },
      correct: "B",
      explanation: "Checking input strings protects operations (like parsing integers) from throwing formatting exceptions."
    },
    {
      id: "c1_m6_q7",
      question: "Which built-in function converts user input text into an integer?",
      options: {
        A: "str()",
        B: "int()",
        C: "float() only",
        D: "num()"
      },
      correct: "B",
      explanation: "The int() casting function converts valid text strings into integers."
    },
    {
      id: "c1_m6_q8",
      question: "In a contact book project, which structure best represents one contact with name and phone?",
      options: {
        A: "A single string",
        B: "A dictionary",
        C: "An integer",
        D: "A boolean"
      },
      correct: "B",
      explanation: "A dictionary maps properties like 'name' and 'phone' cleanly to their values."
    },
    {
      id: "c1_m6_q9",
      question: "What is a good practice when building a mini project with multiple features?",
      options: {
        A: "Write all logic in one giant function",
        B: "Break logic into smaller, reusable functions",
        C: "Avoid using functions",
        D: "Avoid comments"
      },
      correct: "B",
      explanation: "Functional decomposition keeps code readable and makes logic blocks testable."
    },
    {
      id: "c1_m6_q10",
      question: "Which library would help a mini project fetch data from the internet?",
      options: {
        A: "requests",
        B: "turtle",
        C: "math",
        D: "random"
      },
      correct: "A",
      explanation: "The third-party requests library lets Python send standard HTTP/1.1 requests."
    }
  ],
  "Advanced Scaling & High Availability": [
    {
      id: "c1_m7_q1",
      question: "What does 'horizontal scaling' mean for an application?",
      options: {
        A: "Adding more power to a single server",
        B: "Adding more servers to handle load",
        C: "Reducing server count",
        D: "Increasing code complexity"
      },
      correct: "B",
      explanation: "Horizontal scaling scales out by provisioning multiple server instances."
    },
    {
      id: "c1_m7_q2",
      question: "What does 'vertical scaling' typically involve?",
      options: {
        A: "Adding more machines",
        B: "Upgrading CPU/RAM on an existing machine",
        C: "Removing machines",
        D: "Splitting the database"
      },
      correct: "B",
      explanation: "Vertical scaling scales up by increasing resources inside a single server."
    },
    {
      id: "c1_m7_q3",
      question: "What is the primary goal of high availability systems?",
      options: {
        A: "Lower cost only",
        B: "Minimizing downtime and ensuring continuous service",
        C: "Slower response times",
        D: "Using only one server"
      },
      correct: "B",
      explanation: "High availability ensures maximum uptime through failover design."
    },
    {
      id: "c1_m7_q4",
      question: "What is a load balancer used for?",
      options: {
        A: "Storing data permanently",
        B: "Distributing incoming traffic across multiple servers",
        C: "Compiling code",
        D: "Encrypting passwords"
      },
      correct: "B",
      explanation: "Load balancers route incoming network packets evenly to servers."
    },
    {
      id: "c1_m7_q5",
      question: "What does 'failover' mean in a high availability setup?",
      options: {
        A: "The system shuts down permanently",
        B: "Automatically switching to a backup system when one fails",
        C: "Ignoring failed requests",
        D: "Deleting failed servers"
      },
      correct: "B",
      explanation: "Failover redirects load to standby infrastructure during server failures."
    },
    {
      id: "c1_m7_q6",
      question: "What is redundancy in system design meant to prevent?",
      options: {
        A: "Faster response",
        B: "A single point of failure",
        C: "Lower storage costs",
        D: "Code duplication"
      },
      correct: "B",
      explanation: "Having duplicate pathways ensures services remain active if any link fails."
    },
    {
      id: "c1_m7_q7",
      question: "What does 'uptime' measure?",
      options: {
        A: "How fast code compiles",
        B: "The percentage of time a system is operational",
        C: "The number of users",
        D: "The size of the database"
      },
      correct: "B",
      explanation: "Uptime specifies system availability as a percentage of calendar periods."
    },
    {
      id: "c1_m7_q8",
      question: "Which strategy helps handle sudden traffic spikes automatically?",
      options: {
        A: "Manual scaling only",
        B: "Auto-scaling",
        C: "Turning off servers",
        D: "Disabling caching"
      },
      correct: "B",
      explanation: "Auto-scaling dynamically adds/removes resources in response to traffic load."
    },
    {
      id: "c1_m7_q9",
      question: "What is a common metric used to describe availability, like 99.99%?",
      options: {
        A: "Latency",
        B: "Throughput",
        C: "'Nines' of availability",
        D: "Bandwidth"
      },
      correct: "C",
      explanation: "System availability metrics are colloquially described by the count of nines in the percentage."
    },
    {
      id: "c1_m7_q10",
      question: "Why might a system use multiple data centers in different regions?",
      options: {
        A: "To increase downtime",
        B: "To improve resilience against regional outages",
        C: "To make the app slower",
        D: "It has no real benefit"
      },
      correct: "B",
      explanation: "Geographic redundancy ensures that regional infrastructure problems do not knock out services."
    }
  ],
  "Security Auditing & Threat Mitigation": [
    {
      id: "c1_m8_q1",
      question: "What is the main purpose of a security audit?",
      options: {
        A: "To make the app slower",
        B: "To identify vulnerabilities in a system",
        C: "To delete unused code",
        D: "To add new features"
      },
      correct: "B",
      explanation: "Security audits evaluate codebases and server setups to pinpoint risk."
    },
    {
      id: "c1_m8_q2",
      question: "What does SQL Injection attempt to exploit?",
      options: {
        A: "Weak passwords only",
        B: "Improperly sanitized database queries",
        C: "Slow internet connections",
        D: "Outdated fonts"
      },
      correct: "B",
      explanation: "SQL injection executes database commands by passing unescaped queries."
    },
    {
      id: "c1_m8_q3",
      question: "What is the purpose of input sanitization?",
      options: {
        A: "To make code run faster",
        B: "To prevent malicious data from being processed",
        C: "To reduce file size",
        D: "To improve UI design"
      },
      correct: "B",
      explanation: "Stripping raw strings protects downstream processes from injection exploits."
    },
    {
      id: "c1_m8_q4",
      question: "What does 'principle of least privilege' mean?",
      options: {
        A: "Giving all users admin access",
        B: "Giving users only the access they need",
        C: "Removing all permissions",
        D: "Allowing anonymous access everywhere"
      },
      correct: "B",
      explanation: "Minimizing user permissions limits potential damage from compromised accounts."
    },
    {
      id: "c1_m8_q5",
      question: "What is a common defense against Cross-Site Scripting (XSS)?",
      options: {
        A: "Ignoring user input",
        B: "Escaping/sanitizing output rendered in the browser",
        C: "Disabling HTTPS",
        D: "Using longer variable names"
      },
      correct: "B",
      explanation: "Output encoding stops browsers from treating user comments as runnable scripts."
    },
    {
      id: "c1_m8_q6",
      question: "What does encryption at rest protect?",
      options: {
        A: "Data while it's being typed",
        B: "Stored data on disk",
        C: "Only network traffic",
        D: "The user interface"
      },
      correct: "B",
      explanation: "It scrambles files written to disk, preventing access if physical media is stolen."
    },
    {
      id: "c1_m8_q7",
      question: "What is two-factor authentication (2FA) designed to add?",
      options: {
        A: "A second password only",
        B: "An additional verification step beyond a password",
        C: "Faster login",
        D: "A visual theme"
      },
      correct: "B",
      explanation: "2FA requires dynamic elements (SMS/auth app code) in addition to static credentials."
    },
    {
      id: "c1_m8_q8",
      question: "What is a penetration test?",
      options: {
        A: "A performance benchmark",
        B: "A simulated attack to find security weaknesses",
        C: "A UI usability test",
        D: "A database backup process"
      },
      correct: "B",
      explanation: "Pen testing simulates hacker actions to safely test active defense systems."
    },
    {
      id: "c1_m8_q9",
      question: "What does a firewall primarily do?",
      options: {
        A: "Speeds up code execution",
        B: "Filters and controls network traffic",
        C: "Compiles source code",
        D: "Formats text files"
      },
      correct: "B",
      explanation: "Firewalls apply configured rules to authorize or block network packets."
    },
    {
      id: "c1_m8_q10",
      question: "Why should secrets like API keys never be hard-coded in source code?",
      options: {
        A: "It has no downside",
        B: "It risks exposure if the code is shared or leaked",
        C: "It makes code run faster",
        D: "It's required by Python syntax"
      },
      correct: "B",
      explanation: "Environment files or vaults keep keys out of standard git repositories."
    }
  ],
  "System Performance & Caching Latency": [
    {
      id: "c1_m9_q1",
      question: "What does 'latency' refer to?",
      options: {
        A: "The amount of data transferred",
        B: "The delay before a response is received",
        C: "The number of users online",
        D: "The size of a file"
      },
      correct: "B",
      explanation: "Latency tracks structural roundtrip transit time in milliseconds."
    },
    {
      id: "c1_m9_q2",
      question: "What is the main purpose of caching?",
      options: {
        A: "To permanently delete data",
        B: "To store frequently accessed data for faster retrieval",
        C: "To slow down repeated requests",
        D: "To encrypt data"
      },
      correct: "B",
      explanation: "Caches keep active assets in high-speed, local memory locations."
    },
    {
      id: "c1_m9_q3",
      question: "What is a 'cache hit'?",
      options: {
        A: "When requested data is not found in the cache",
        B: "When requested data is found in the cache",
        C: "A system crash",
        D: "A failed request"
      },
      correct: "B",
      explanation: "A cache hit reads memory directly, skipping slow relational disk lookups."
    },
    {
      id: "c1_m9_q4",
      question: "What does 'cache invalidation' refer to?",
      options: {
        A: "Making the cache permanent",
        B: "Removing or updating outdated cached data",
        C: "Doubling the cache size",
        D: "Encrypting cached data"
      },
      correct: "B",
      explanation: "Invalidation flushes stale elements, ensuring responses are correct."
    },
    {
      id: "c1_m9_q5",
      question: "Which of these is a commonly used in-memory caching system?",
      options: {
        A: "Redis",
        B: "PostgreSQL",
        C: "Git",
        D: "Docker"
      },
      correct: "A",
      explanation: "Redis is a popular key-value in-memory cache system."
    },
    {
      id: "c1_m9_q6",
      question: "What does 'throughput' measure in system performance?",
      options: {
        A: "The delay of a single request",
        B: "The amount of work processed in a given time",
        C: "The number of bugs in code",
        D: "The color scheme of the UI"
      },
      correct: "B",
      explanation: "Throughput tracks transactions or volume sent per second."
    },
    {
      id: "c1_m9_q7",
      question: "What is a common cause of high latency in web applications?",
      options: {
        A: "Efficient database indexing",
        B: "Unoptimized database queries",
        C: "Using caching",
        D: "Using a CDN"
      },
      correct: "B",
      explanation: "Sequential scans without indexes block resources and escalate response delays."
    },
    {
      id: "c1_m9_q8",
      question: "What is the purpose of a Content Delivery Network (CDN)?",
      options: {
        A: "To store source code",
        B: "To serve content from servers closer to the user",
        C: "To compile Python code",
        D: "To manage user passwords"
      },
      correct: "B",
      explanation: "CDNs distribute media files geographically to reduce request latency."
    },
    {
      id: "c1_m9_q9",
      question: "What does 'TTL' (Time To Live) control in caching?",
      options: {
        A: "How long the server stays on",
        B: "How long cached data remains valid before expiring",
        C: "The maximum file size",
        D: "The number of users allowed"
      },
      correct: "B",
      explanation: "TTL dictates cache lifespan before elements are labeled stale and re-fetched."
    },
    {
      id: "c1_m9_q10",
      question: "Why might reducing database round trips improve performance?",
      options: {
        A: "It increases latency",
        B: "Each round trip adds network delay, so fewer trips means faster responses",
        C: "It has no effect on speed",
        D: "It only affects storage size"
      },
      correct: "B",
      explanation: "Bundling queries avoids compounding connection handshakes and network overhead."
    }
  ],
  "Production Infrastructure & Orchestration": [
    {
      id: "c1_m10_q1",
      question: "What is the main purpose of container orchestration tools like Kubernetes?",
      options: {
        A: "Writing code faster",
        B: "Automating deployment, scaling, and management of containers",
        C: "Designing user interfaces",
        D: "Editing text files"
      },
      correct: "B",
      explanation: "Orchestration automates cluster schedules, container routing, and health tracking."
    },
    {
      id: "c1_m10_q2",
      question: "What is a 'container' in the context of deployment?",
      options: {
        A: "A physical server",
        B: "A lightweight, isolated package containing an app and its dependencies",
        C: "A type of database",
        D: "A programming language"
      },
      correct: "B",
      explanation: "Containers package process runtimes safely, avoiding configuration drift."
    },
    {
      id: "c1_m10_q3",
      question: "What does CI/CD stand for?",
      options: {
        A: "Code Integration / Code Deployment",
        B: "Continuous Integration / Continuous Deployment",
        C: "Central Index / Central Data",
        D: "Custom Install / Custom Delete"
      },
      correct: "B",
      explanation: "CI/CD automates automated code testing and live system releases."
    },
    {
      id: "c1_m10_q4",
      question: "What is the purpose of a staging environment?",
      options: {
        A: "To permanently host production traffic",
        B: "To test changes before releasing to production",
        C: "To store backups only",
        D: "To replace the production server"
      },
      correct: "B",
      explanation: "Staging mirrors production setups, allowing safe validation of updates."
    },
    {
      id: "c1_m10_q5",
      question: "What does 'infrastructure as code' mean?",
      options: {
        A: "Writing infrastructure manuals by hand",
        B: "Managing and provisioning infrastructure through code/config files",
        C: "Avoiding automation entirely",
        D: "Using only manual server setup"
      },
      correct: "B",
      explanation: "Declaring network/server setups in code secures consistency across environments."
    },
    {
      id: "c1_m10_q6",
      question: "What is a rollback in deployment?",
      options: {
        A: "Deploying a new version faster",
        B: "Reverting to a previous stable version after an issue",
        C: "Deleting all servers",
        D: "Merging two branches"
      },
      correct: "B",
      explanation: "Rollbacks replace buggy deployments with verified previous versions."
    },
    {
      id: "c1_m10_q7",
      question: "What is the purpose of environment variables in production apps?",
      options: {
        A: "To store configuration separately from code",
        B: "To slow down the application",
        C: "To replace all functions",
        D: "To display UI text"
      },
      correct: "A",
      explanation: "Environment variables keep secrets and unique URLs outside codebase revisions."
    },
    {
      id: "c1_m10_q8",
      question: "What does 'zero-downtime deployment' aim to achieve?",
      options: {
        A: "Taking the app offline during updates",
        B: "Updating an app without interrupting service to users",
        C: "Deleting old versions immediately",
        D: "Running two apps at once with no coordination"
      },
      correct: "B",
      explanation: "Techniques like rolling updates keep active containers running during releases."
    },
    {
      id: "c1_m10_q9",
      question: "What is the role of a reverse proxy like Nginx in production?",
      options: {
        A: "Writing application code",
        B: "Forwarding client requests to backend servers",
        C: "Storing files permanently",
        D: "Compiling Python scripts"
      },
      correct: "B",
      explanation: "Reverse proxies handle SSL termination, caching, and inbound packet forwarding."
    },
    {
      id: "c1_m10_q10",
      question: "Why is logging important in production systems?",
      options: {
        A: "It has no real use",
        B: "It helps monitor behavior and debug issues after deployment",
        C: "It slows down all requests significantly with no benefit",
        D: "It replaces the need for testing"
      },
      correct: "B",
      explanation: "Log engines create persistent logs enabling root cause analysis of failures."
    }
  ]
};

// Exact Final Exam questions for Python for Beginners (15 questions)
export const PYTHON_FINAL_EXAM_QUESTIONS = [
  {
    id: "q-course-web-dev-101-1",
    text: "(Q1) Which symbol starts a comment in Python?",
    options: ["//", "#", "/*", "--"],
    correctOptionIndex: 1 // "#" (B)
  },
  {
    id: "q-course-web-dev-101-2",
    text: "(Q2) Which keyword defines a function?",
    options: ["func", "def", "function", "define"],
    correctOptionIndex: 1 // "def" (B)
  },
  {
    id: "q-course-web-dev-101-3",
    text: "(Q3) Which data type is immutable?",
    options: ["List", "Tuple", "Dictionary", "Set"],
    correctOptionIndex: 1 // "Tuple" (B)
  },
  {
    id: "q-course-web-dev-101-4",
    text: "(Q4) What does len() return for a list?",
    options: ["The last item", "The number of elements", "The first item", "The data type"],
    correctOptionIndex: 1 // "The number of elements" (B)
  },
  {
    id: "q-course-web-dev-101-5",
    text: "(Q5) Which loop is best when the number of repetitions is known?",
    options: ["while", "for", "do-while", "repeat"],
    correctOptionIndex: 1 // "for" (B)
  },
  {
    id: "q-course-web-dev-101-6",
    text: "(Q6) Which block handles exceptions?",
    options: ["catch", "except", "handle", "rescue"],
    correctOptionIndex: 1 // "except" (B)
  },
  {
    id: "q-course-web-dev-101-7",
    text: "(Q7) What does 'import' do?",
    options: ["Deletes a module", "Brings code from another file/module into use", "Compiles the program", "Creates a new variable"],
    correctOptionIndex: 1 // "Brings code from another file/module into use" (B)
  },
  {
    id: "q-course-web-dev-101-8",
    text: "(Q8) Which mode opens a file for reading only?",
    options: ["'w'", "'r'", "'a'", "'x'"],
    correctOptionIndex: 1 // "'r'" (B)
  },
  {
    id: "q-course-web-dev-101-9",
    text: "(Q9) What does horizontal scaling involve?",
    options: ["Upgrading one server's hardware", "Adding more servers", "Deleting servers", "Reducing code size"],
    correctOptionIndex: 1 // "Adding more servers" (B)
  },
  {
    id: "q-course-web-dev-101-10",
    text: "(Q10) What is the purpose of a load balancer?",
    options: ["Encrypt files", "Distribute traffic across servers", "Compile code", "Store passwords"],
    correctOptionIndex: 1 // "Distribute traffic across servers" (B)
  },
  {
    id: "q-course-web-dev-101-11",
    text: "(Q11) What does SQL Injection exploit?",
    options: ["Weak Wi-Fi", "Poorly sanitized database queries", "Slow CPUs", "Old browsers"],
    correctOptionIndex: 1 // "Poorly sanitized database queries" (B)
  },
  {
    id: "q-course-web-dev-101-12",
    text: "(Q12) What is caching primarily used for?",
    options: ["Permanently deleting data", "Speeding up access to frequently used data", "Encrypting traffic", "Formatting code"],
    correctOptionIndex: 1 // "Speeding up access to frequently used data" (B)
  },
  {
    id: "q-course-web-dev-101-13",
    text: "(Q13) What does CI/CD stand for?",
    options: ["Continuous Integration / Continuous Deployment", "Code Index / Code Data", "Central Install / Central Deploy", "Compile Instantly / Compile Directly"],
    correctOptionIndex: 0 // "Continuous Integration / Continuous Deployment" (A)
  },
  {
    id: "q-course-web-dev-101-14",
    text: "(Q14) What is a container in modern deployment?",
    options: ["A physical machine", "A lightweight package with app and dependencies", "A type of loop", "A database engine"],
    correctOptionIndex: 1 // "A lightweight package with app and dependencies" (B)
  },
  {
    id: "q-course-web-dev-101-15",
    text: "(Q15) Why is input validation important?",
    options: ["It's not important", "It prevents crashes and security issues from bad input", "It only matters for large apps", "It slows down small projects unnecessarily"],
    correctOptionIndex: 1 // "It prevents crashes and security issues from bad input" (B)
  }
];
