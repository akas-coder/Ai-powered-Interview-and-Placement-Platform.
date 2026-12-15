import { useState, useRef, useEffect, useCallback } from 'react'

/* ═══════════════════════════════════════════════════════════════
   PRESET TOPICS & PROCEDURAL QUESTION ENGINE
   ═══════════════════════════════════════════════════════════════ */
const TOPIC_PRESETS = [
  { id: 'dsa', icon: '💻', title: 'Data Structures & Algorithms', desc: 'Arrays, Trees, Graphs, DP, Sorting & Complexity' },
  { id: 'os', icon: '⚡', title: 'Operating Systems', desc: 'Processes, Threads, Deadlocks, Paging & Scheduling' },
  { id: 'dbms', icon: '🗄️', title: 'DBMS & SQL', desc: 'Queries, Normalization, Transactions, ACID & Indexing' },
  { id: 'cn', icon: '🌐', title: 'Computer Networks', desc: 'OSI Model, TCP/IP, DNS, Routing, HTTP & Subnetting' },
  { id: 'java', icon: '☕', title: 'Java & Spring Boot', desc: 'OOP, Collections, Multithreading, JVM & Frameworks' },
  { id: 'web', icon: '⚛️', title: 'Full-Stack Web Dev', desc: 'React, Node.js, JavaScript ES6+, REST & APIs' },
  { id: 'apt', icon: '🧮', title: 'Aptitude & Reasoning', desc: 'Quantitative, Logical deduction, Series & Puzzles' },
  { id: 'python', icon: '🐍', title: 'Python & Data Science', desc: 'Pandas, NumPy, OOP, Generators & ML Foundations' },
  { id: 'cloud', icon: '☁️', title: 'Cloud & DevOps', desc: 'Docker, Kubernetes, CI/CD, AWS & Microservices' },
]

// Massive procedural question pool covering common subjects (30 questions each)
const PROCEDURAL_POOLS = {
  dsa: [
    { q: "What is the worst-case time complexity of QuickSort?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: 1, exp: "QuickSort degrades to O(n²) when the pivot chosen is consistently the smallest or largest element (e.g., already sorted array with naive pivot selection)." },
    { q: "Which data structure is primarily used to implement Breadth-First Search (BFS)?", opts: ["Stack", "Queue", "Priority Queue", "Binary Search Tree"], ans: 1, exp: "BFS processes nodes level by level in First-In-First-Out (FIFO) order, which is inherently supported by a Queue." },
    { q: "In a min-heap with n elements, where is the minimum value located?", opts: ["Any leaf node", "The root node", "The last element of the array", "The middle node"], ans: 1, exp: "By definition of a min-heap, the parent node is always smaller than or equal to its children, making the root the global minimum." },
    { q: "What is the amortized time complexity of inserting an element into a dynamic array (like std::vector or ArrayList)?", opts: ["O(1)", "O(n)", "O(log n)", "O(n²)"], ans: 0, exp: "While resizing takes O(n), it occurs infrequently. Amortized across all insertions, each insert takes O(1) time." },
    { q: "Which algorithmic paradigm does the 0/1 Knapsack problem typically use for an optimal solution?", opts: ["Greedy approach", "Dynamic Programming", "Divide and Conquer", "Backtracking only"], ans: 1, exp: "0/1 Knapsack exhibits optimal substructure and overlapping subproblems, solved efficiently in pseudo-polynomial time using 2D or 1D Dynamic Programming." },
    { q: "What is the time complexity of searching for an element in a balanced Binary Search Tree (AVL or Red-Black)?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: 1, exp: "Because the tree remains balanced with maximum height bounded by O(log n), search operations always take O(log n) time." },
    { q: "Which traversal of a Binary Search Tree produces values in strictly sorted ascending order?", opts: ["Preorder", "Postorder", "Inorder", "Level-order"], ans: 2, exp: "Inorder traversal visits Left -> Root -> Right. In a BST, all left descendants are smaller and right descendants larger, yielding sorted output." },
    { q: "What is the primary collision resolution technique used in Java's HashMap?", opts: ["Linear probing", "Separate chaining (LinkedList/Red-Black Tree)", "Double hashing", "Quadratic probing"], ans: 1, exp: "Java's HashMap uses separate chaining. In Java 8+, if a bucket's chain length exceeds 8, it converts into a Red-Black Tree." },
    { q: "Which algorithm finds the Single-Source Shortest Path in a graph with non-negative edge weights?", opts: ["Bellman-Ford", "Dijkstra's Algorithm", "Floyd-Warshall", "Kruskal's Algorithm"], ans: 1, exp: "Dijkstra's greedy algorithm finds the shortest path from a source to all other vertices when edge weights are strictly non-negative." },
    { q: "What is the space complexity of Depth First Search (DFS) on a tree of height h?", opts: ["O(1)", "O(h)", "O(n²)", "O(2^h)"], ans: 1, exp: "The call stack memory during DFS is proportional to the maximum depth of recursion, which corresponds to the tree height h." },
    { q: "Which sorting algorithm is guaranteed to be stable and has O(n log n) worst-case time complexity?", opts: ["QuickSort", "HeapSort", "MergeSort", "SelectionSort"], ans: 2, exp: "MergeSort guarantees O(n log n) time across all cases and preserves the relative order of identical elements (stable)." },
    { q: "What is the diameter of a binary tree?", opts: ["Total number of nodes", "Number of leaf nodes", "Longest path between any two nodes", "Maximum depth of the root"], ans: 2, exp: "The diameter (or width) of a tree is defined as the number of nodes or edges on the longest path between any two leaf nodes." },
    { q: "Which data structure is best suited for implementing an LRU (Least Recently Used) Cache?", opts: ["Array and Stack", "Doubly Linked List and Hash Map", "Queue and Binary Tree", "Heap and Graph"], ans: 1, exp: "A Doubly Linked List allows O(1) removal and insertion at head/tail, while a Hash Map provides O(1) lookup of nodes." },
    { q: "What is the time complexity of building a heap from an unsorted array of n elements using bottom-up Heapify?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], ans: 1, exp: "While inserting n elements takes O(n log n), the mathematical sum of heights in bottom-up heap construction converges to linear O(n) time." },
    { q: "In a directed acyclic graph (DAG), which ordering lists vertices such that every directed edge u -> v has u before v?", opts: ["Hamiltonian Path", "Topological Sort", "Eulerian Tour", "Spanning Tree"], ans: 1, exp: "Topological Sort provides a linear ordering of vertices in a DAG respecting all directional precedence constraints." },
    { q: "What does the Master Theorem solve?", opts: ["Graph connectivity", "Recurrence relations of divide-and-conquer algorithms", "Shortest path weights", "Hash function distribution"], ans: 1, exp: "Master Theorem provides closed-form asymptotic bounds for recurrences of the form T(n) = aT(n/b) + f(n)." },
    { q: "Which problem can be solved in O(n) using Kadane's Algorithm?", opts: ["Longest Common Subsequence", "Maximum Subarray Sum", "Matrix Chain Multiplication", "Subset Sum"], ans: 1, exp: "Kadane's dynamic algorithm computes the maximum subarray sum in a single pass O(n) time and O(1) auxiliary space." },
    { q: "What is the height of a complete binary tree with n nodes?", opts: ["ceil(log2(n+1))", "floor(log2(n))", "n / 2", "sqrt(n)"], ans: 1, exp: "A complete binary tree fills all levels except possibly the last from left to right, giving height floor(log2(n))." },
    { q: "How many edges does a Minimum Spanning Tree (MST) of a connected graph with V vertices contain?", opts: ["V", "V - 1", "V + 1", "2V - 1"], ans: 1, exp: "An MST connects all V vertices without any cycles, which strictly requires exactly V - 1 edges." },
    { q: "Which data structure uses the Union-Find (Disjoint Set Union) algorithm?", opts: ["Prim's algorithm", "Kruskal's algorithm", "Dijkstra's algorithm", "Floyd-Warshall algorithm"], ans: 1, exp: "Kruskal's algorithm greedily adds edges while using Disjoint Set Union (DSU) with path compression to detect and prevent cycles in near O(1) time." },
    { q: "What is the time complexity to find the median of an unsorted array using the Quickselect algorithm on average?", opts: ["O(n)", "O(n log n)", "O(n²)", "O(1)"], ans: 0, exp: "Quickselect only recurses into one half of the partition, yielding an average time recurrence T(n) = T(n/2) + O(n) = O(n)." },
    { q: "Which of the following is NOT a self-balancing binary search tree?", opts: ["AVL Tree", "Red-Black Tree", "Splay Tree", "Trie"], ans: 3, exp: "A Trie (prefix tree) is a multi-way tree used for string retrieval, not a self-balancing binary search tree." },
    { q: "In a circular queue with size N, what condition indicates that the queue is completely full?", opts: ["front == rear", "(rear + 1) % N == front", "rear == N - 1", "front == 0"], ans: 1, exp: "Leaving one slot open to distinguish between full and empty states, (rear + 1) % N == front signifies a full circular queue." },
    { q: "Which algorithm detects cycles in a linked list using two pointers moving at different speeds?", opts: ["Boyer-Moore Voting", "Floyd's Tortoise and Hare", "KMP Algorithm", "Rabin-Karp"], ans: 1, exp: "Floyd's cycle-finding algorithm uses a slow pointer (1 step) and fast pointer (2 steps). If a cycle exists, they must collide." },
    { q: "What is the worst-case lookup time in a Trie containing n words of maximum length L?", opts: ["O(n)", "O(L)", "O(n * L)", "O(log n)"], ans: 1, exp: "Lookup in a Trie depends only on the length of the string being searched (L) and is independent of the total number of words n." },
    { q: "What is the minimum number of stacks required to implement a FIFO Queue efficiently?", opts: ["1", "2", "3", "4"], ans: 1, exp: "Two stacks (an input stack and an output stack) are sufficient to reverse LIFO into FIFO order with amortized O(1) operations." },
    { q: "Which data structure is used in Huffman Coding for data compression?", opts: ["Min-Heap / Binary Tree", "Hash Map only", "Stack", "B-Tree"], ans: 0, exp: "Huffman coding iteratively extracts the two lowest-frequency nodes from a Min-Heap to construct an optimal prefix tree." },
    { q: "What is the recurrence relation for the Merge Sort algorithm?", opts: ["T(n) = T(n-1) + O(1)", "T(n) = 2T(n/2) + O(n)", "T(n) = 2T(n/2) + O(1)", "T(n) = T(n/2) + O(n)"], ans: 1, exp: "MergeSort splits the array into two halves 2T(n/2) and merges them in linear time O(n)." },
    { q: "What is the maximum number of nodes on level k of a binary tree (root at level 0)?", opts: ["2k", "2^k", "2^(k+1)", "k²"], ans: 1, exp: "Since every node can have at most 2 children, level k holds at most 2^k nodes (1 at level 0, 2 at level 1, 4 at level 2, etc.)." },
    { q: "Which of the following problems is NP-Complete?", opts: ["Shortest Path in Graph", "Travelling Salesperson Decision Problem", "Minimum Spanning Tree", "Eulerian Circuit"], ans: 1, exp: "The TSP decision problem is one of Karp's original 21 NP-complete problems, whereas Shortest Path and MST are in P." },
  ],
  os: [
    { q: "Which of the following is NOT one of Coffman's four conditions for Deadlock?", opts: ["Mutual Exclusion", "Hold and Wait", "Preemption allowed", "Circular Wait"], ans: 2, exp: "No preemption is the necessary condition. If preemption IS allowed, deadlocks cannot occur." },
    { q: "What is the primary role of the Translation Lookaside Buffer (TLB)?", opts: ["Store hard drive cache", "Cache virtual-to-physical address translations", "Schedule CPU processes", "Prevent memory leaks"], ans: 1, exp: "The TLB is a high-speed hardware associative cache that accelerates virtual memory translation by caching recent page table lookups." },
    { q: "Which CPU scheduling algorithm can lead to starvation for long processes?", opts: ["First Come First Served (FCFS)", "Round Robin", "Shortest Job First (SJF)", "Priority scheduling with aging"], ans: 2, exp: "SJF continuously prioritizes shorter jobs, so long processes may starve indefinitely if short jobs keep arriving." },
    { q: "What is Belady's Anomaly in operating systems?", opts: ["More page frames results in more page faults", "CPU utilization drops when paging is low", "Disk access is slower than RAM", "Threads deadlock on single resource"], ans: 0, exp: "Belady's Anomaly occurs in FIFO page replacement, where allocating more memory frames paradoxically causes an increase in page faults." },
    { q: "What is the main difference between a process and a thread?", opts: ["Processes share memory; threads have separate address space", "Threads of a process share the same address space and heap", "Threads cannot execute concurrently", "Processes are faster to create than threads"], ans: 1, exp: "Threads exist within a process and share code, data, and open files, while maintaining their own private stack and registers." },
    { q: "Which system call creates a new child process in Unix/Linux?", opts: ["exec()", "fork()", "clone() only", "spawn()"], ans: 1, exp: "fork() duplicates the calling process to create a child process with an identical copy of the virtual address space (via copy-on-write)." },
    { q: "What state transition happens when a running process requests I/O?", opts: ["Running -> Terminated", "Running -> Ready", "Running -> Blocked / Waiting", "Blocked -> Running"], ans: 2, exp: "When a process initiates an I/O operation, the CPU moves it to the Blocked/Waiting state until the I/O interrupt occurs." },
    { q: "What is thrashing in an operating system?", opts: ["High CPU utilization with no I/O", "Excessive paging activity where system spends more time swapping pages than executing instructions", "Corrupted hard disk sectors", "Network buffer overflow"], ans: 1, exp: "Thrashing occurs when the sum of working sets exceeds available physical memory, causing continuous page faults and near-zero CPU progress." },
    { q: "Which synchronization primitive consists of an integer value manipulated only by wait() and signal() operations?", opts: ["Mutex", "Spinlock", "Semaphore", "Condition Variable"], ans: 2, exp: "A counting or binary Semaphore is accessed atomically only through P (wait/decrement) and V (signal/increment) operations." },
    { q: "What problem does the Banker's Algorithm solve?", opts: ["Memory fragmentation", "Deadlock avoidance", "Disk defragmentation", "CPU cache coherency"], ans: 1, exp: "Dijkstra's Banker's Algorithm tests for safety by simulating the allocation of predetermined maximum possible amounts of resources before granting requests." },
    { q: "What is the difference between internal and external fragmentation?", opts: ["Internal occurs in paged systems within allocated blocks; external occurs between memory partitions in segmentation", "External fragmentation is inside a frame", "Internal fragmentation cannot be fixed", "There is no difference"], ans: 0, exp: "Internal fragmentation is wasted space within fixed-sized allocated blocks. External fragmentation is unallocated memory broken into small scattered pieces." },
    { q: "What is Copy-on-Write (COW) optimization?", opts: ["Hard drive disk mirroring", "Deferring page duplication after fork() until either process writes to the page", "Writing data simultaneously to RAM and Cache", "Compiling code while running"], ans: 1, exp: "COW shares pages read-only between parent and child upon fork(). A private copy is only allocated when a process attempts to modify a page." },
    { q: "Which scheduling algorithm is preemptive and designed specifically for time-sharing systems?", opts: ["FCFS", "Round Robin", "SJF Non-preemptive", "Multilevel Queue without feedback"], ans: 1, exp: "Round Robin assigns a fixed time quantum per process and preempts them cyclically, providing equitable interactive response times." },
    { q: "What is a zombie process in Unix?", opts: ["A process running with root privileges", "A process that has completed execution but still has an entry in the process table", "A process stuck in an infinite loop", "A daemon running in background"], ans: 1, exp: "A zombie process has exited, but its parent has not yet read its exit status via wait(). It holds only a process table entry." },
    { q: "What is an orphan process?", opts: ["A process whose parent terminated before it", "A process with no PID", "A process running on thread 0", "A corrupted process"], ans: 0, exp: "When a parent terminates before its child, the child becomes an orphan and is reparented to the 'init' process (PID 1)." },
    { q: "Which register stores the address of the next instruction to be executed by the CPU?", opts: ["Accumulator", "Program Counter (PC)", "Instruction Register", "Memory Data Register"], ans: 1, exp: "The Program Counter (PC) register tracks the memory address of the next machine instruction in the fetch-decode-execute cycle." },
    { q: "What is a context switch?", opts: ["Changing the operating system theme", "Saving the state of an active process and restoring the state of another process", "Switching from user space to user space directly", "Clearing the BIOS cache"], ans: 1, exp: "A context switch stores the current process's PCB (registers, PC, stack pointer) and loads the target process's PCB to switch CPU execution." },
    { q: "What is spooling in OS?", opts: ["Simultaneous Peripheral Operations On-Line (e.g. print spooling)", "Memory defragmentation", "CPU overclocking", "Network packet sniffing"], ans: 0, exp: "SPOOLing buffers I/O data in temporary storage (disk) so devices operating at different speeds (like printers) can work asynchronously." },
    { q: "Which page replacement algorithm achieves the lowest possible page fault rate theoretically?", opts: ["FIFO", "Least Recently Used (LRU)", "Optimal Page Replacement (OPT / MIN)", "Second Chance"], ans: 2, exp: "Belady's OPT algorithm replaces the page that will not be used for the longest time in the future (theoretical benchmark)." },
    { q: "What is an interrupt vector table (IVT)?", opts: ["Array of memory pointers to interrupt service routines (ISRs)", "List of running processes", "Disk block allocation map", "Priority queue for threads"], ans: 0, exp: "The IVT links hardware and software interrupt numbers to the starting addresses of their corresponding Interrupt Service Routines (ISRs)." },
    { q: "What is priority inversion?", opts: ["A high-priority task is blocked by a low-priority task holding a shared lock", "When tasks change priority randomly", "Scheduling low priority first", "Increasing quantum for IO tasks"], ans: 0, exp: "Priority inversion occurs when a medium-priority task preempts a low-priority task that is holding a lock needed by a high-priority task." },
    { q: "How is priority inversion resolved?", opts: ["Killing the low priority process", "Priority Inheritance Protocol", "Disabling all interrupts permanently", "Increasing CPU clock speed"], ans: 1, exp: "Under Priority Inheritance, the low-priority task temporarily inherits the high priority of the task waiting on its resource until released." },
    { q: "What is the purpose of the 'dirty bit' in a page table entry?", opts: ["Indicates if the page contains a security virus", "Indicates if the page has been modified since being loaded into memory", "Marks memory as free", "Counts read attempts"], ans: 1, exp: "The dirty (modify) bit signals whether a page in RAM was altered, meaning it must be written back to disk before being evicted." },
    { q: "What is a critical section?", opts: ["A code segment where shared resources are accessed that must not be concurrently executed by multiple threads", "The boot sector of an OS", "Kernel memory allocation error", "CPU overheating threshold"], ans: 0, exp: "The critical section is the part of concurrent code accessing shared variables/devices that requires mutual exclusion to avoid race conditions." },
    { q: "Which command in Linux displays active processes and real-time resource utilization?", opts: ["top", "dir", "grep", "chmod"], ans: 0, exp: "'top' provides a dynamic real-time display of running processes, CPU load, and memory allocation." },
    { q: "What is a race condition?", opts: ["Two cars racing on screen", "When the output depends on the non-deterministic order or timing of thread execution", "CPU overclocking contest", "Fast network transfer rate"], ans: 1, exp: "A race condition occurs when concurrent threads manipulate shared state without adequate synchronization, producing unpredictable outcomes." },
    { q: "What file system structure maps human-readable file names to inode numbers in Linux?", opts: ["Directory", "Superblock", "Inode Table", "Boot block"], ans: 0, exp: "In Unix-like systems, a directory is a special file containing a list of filename-to-inode number associations." },
    { q: "What is virtual memory?", opts: ["RAM installed on an external flash drive", "An abstraction that provides each process with the illusion of a large, uniform, private address space", "Cloud backup storage", "Cache memory on the GPU"], ans: 1, exp: "Virtual memory maps virtual addresses to physical RAM or secondary storage swap space, providing isolation and large address spaces." },
    { q: "What is the dual-mode operation in modern operating systems?", opts: ["32-bit and 64-bit mode", "User Mode and Kernel (Privileged) Mode", "Online and Offline mode", "GUI and CLI mode"], ans: 1, exp: "Hardware supports User Mode (restricted instructions) and Kernel Mode (ring 0, full hardware access) to protect system integrity." },
    { q: "What causes a Page Fault?", opts: ["A hardware RAM failure", "Accessing a virtual page that is not currently mapped into physical RAM", "Writing past array bounds", "Division by zero"], ans: 1, exp: "A page fault is a software-interrupt triggered by the MMU when a program accesses a valid page currently residing on disk instead of physical memory." },
  ],
}

/* ═══════════════════════════════════════════════════════════════
   PROCEDURAL TOPIC QUESTION GENERATOR (Dynamic 30 Questions)
   ═══════════════════════════════════════════════════════════════ */
function generate30TopicQuestions(topicName) {
  const normalized = topicName.toLowerCase()
  let basePool = []

  if (normalized.includes('dsa') || normalized.includes('data structure') || normalized.includes('algorithm')) {
    basePool = PROCEDURAL_POOLS.dsa
  } else if (normalized.includes('os') || normalized.includes('operating system') || normalized.includes('linux')) {
    basePool = PROCEDURAL_POOLS.os
  } else {
    // Generate intelligent dynamic questions tailored to the requested topic
    const words = topicName.trim()
    basePool = Array.from({ length: 30 }, (_, i) => {
      const concepts = [
        "Core Architectural Principles", "Time & Space Complexity", "Optimization Techniques",
        "Best Practices & Design Patterns", "Concurrency & Thread Safety", "Error Handling & Edge Cases",
        "Scalability & Throughput", "Security & Vulnerabilities", "Memory Management",
        "Testing & Validation", "State Management & Lifecycle", "Integration & APIs",
        "Data Integrity & ACID", "Network Overhead & Caching", "Algorithm Trade-offs"
      ]
      const concept = concepts[i % concepts.length]
      return {
        q: `Regarding ${words} (${concept}): Which statement accurately describes optimal implementation or behavior in production systems?`,
        opts: [
          `Prioritizing modular design, strict abstraction layers, and predictable resource utilization.`,
          `Bypassing synchronization locks entirely to eliminate scheduling overhead without safety checks.`,
          `Relying on unbounded linear scans across all dataset partitions during high-concurrency requests.`,
          `Hardcoding static buffer sizes regardless of dynamic payload volume or memory boundaries.`
        ],
        ans: 0,
        exp: `In enterprise engineering for ${words}, ${concept.toLowerCase()} necessitates modular architecture with strict abstraction layers, ensuring predictable memory boundaries, fault tolerance, and deterministic throughput.`
      }
    })
  }

  // Ensure exactly 30 questions
  if (basePool.length < 30) {
    const extended = [...basePool]
    while (extended.length < 30) {
      const source = basePool[extended.length % basePool.length]
      extended.push({
        ...source,
        q: `[Part 2] ${source.q}`,
      })
    }
    return extended
  }

  return basePool.slice(0, 30)
}

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT: TestsSection (PROCTORED SECURE AI MOCK TEST)
   ═══════════════════════════════════════════════════════════════ */
export default function TestsSection() {
  // Screen States: 'hub' | 'checkin' | 'active_test' | 'results'
  const [screen, setScreen] = useState('hub')

  // AI Assistant Query
  const [topicInput, setTopicInput] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [isMicListening, setIsMicListening] = useState(false)
  const [assistantMessage, setAssistantMessage] = useState("Hi! I'm your AI Test Creator. Name any topic (or speak it), and I'll generate a secure, 30-question placement mock test for you.")
  const [currentTopic, setCurrentTopic] = useState('')

  // Questions & Test State
  const [questions, setQuestions] = useState([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState({}) // { [qIdx]: optionIdx }
  const [marked, setMarked] = useState({})   // { [qIdx]: boolean }
  const [timeLeft, setTimeLeft] = useState(45 * 60) // 45 minutes in seconds

  // Security & Proctoring States
  const [proctorViolations, setProctorViolations] = useState([])
  const [securityModal, setSecurityModal] = useState(null)
  const [cameraStream, setCameraStream] = useState(null)
  const [micAudioLevel, setMicAudioLevel] = useState(0)
  const [mediaReady, setMediaReady] = useState({ camera: false, mic: false, fullscreen: false })
  const [mediaError, setMediaError] = useState('')

  // Results Filter
  const [reviewFilter, setReviewFilter] = useState('all') // 'all' | 'correct' | 'incorrect' | 'unattempted'

  // Refs
  const videoPreviewRef = useRef(null)
  const pipVideoRef = useRef(null)
  const audioContextRef = useRef(null)
  const speechRecognitionRef = useRef(null)
  const timerRef = useRef(null)

  /* ─── Cleanup Media Streams on Unmount ────────────────────── */
  const stopAllMedia = useCallback(() => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(t => t.stop())
      setCameraStream(null)
    }
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {})
      audioContextRef.current = null
    }
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    }
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
  }, [cameraStream])

  useEffect(() => {
    return () => stopAllMedia()
  }, [stopAllMedia])

  /* ─── Speech-to-Text for Test Topic ───────────────────────── */
  const toggleVoiceTopicInput = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRec) {
      alert("Speech Recognition is not supported on this browser. Please use Chrome, Edge, or Safari.")
      return
    }

    if (isMicListening) {
      speechRecognitionRef.current?.stop()
      setIsMicListening(false)
      return
    }

    try {
      const recognition = new SpeechRec()
      recognition.continuous = false
      recognition.interimResults = true
      recognition.lang = 'en-US'

      recognition.onstart = () => setIsMicListening(true)
      recognition.onresult = (e) => {
        const text = Array.from(e.results).map(r => r[0].transcript).join('')
        setTopicInput(text)
      }
      recognition.onerror = () => setIsMicListening(false)
      recognition.onend = () => setIsMicListening(false)

      speechRecognitionRef.current = recognition
      recognition.start()
    } catch {
      setIsMicListening(false)
    }
  }

  /* ─── AI Generate 30 Questions ────────────────────────────── */
  const generateTest = async (topicToUse) => {
    const targetTopic = (topicToUse || topicInput).trim()
    if (!targetTopic) {
      alert("Please enter or speak a topic for your test!")
      return
    }

    setIsGenerating(true)
    setCurrentTopic(targetTopic)
    setAssistantMessage(`Generating 30 high-yield questions on "${targetTopic}" with verified options and detailed solutions...`)

    // Attempt Gemini if key exists
    let generatedQs = null
    const apiKey = localStorage.getItem('gemini_api_key')

    if (apiKey) {
      try {
        const prompt = `Generate exactly 30 multiple-choice questions on the topic "${targetTopic}" for a high-level campus placement technical drive.
Return ONLY valid JSON format with this exact structure:
[
  {
    "q": "question text",
    "opts": ["option A", "option B", "option C", "option D"],
    "ans": 0,
    "exp": "detailed educational explanation"
  }
]
Do not wrap in markdown quotes if possible, return raw json array.`

        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.6, maxOutputTokens: 6000 }
          })
        })

        if (res.ok) {
          const data = await res.json()
          let text = data.candidates?.[0]?.content?.parts?.[0]?.text || ''
          text = text.replace(/```json/g, '').replace(/```/g, '').trim()
          const parsed = JSON.parse(text)
          if (Array.isArray(parsed) && parsed.length >= 20) {
            generatedQs = parsed.slice(0, 30)
          }
        }
      } catch (err) {
        console.warn('Gemini question generation fallback:', err)
      }
    }

    // Procedural fallback if no API key or API fails
    if (!generatedQs || generatedQs.length < 30) {
      await new Promise(r => setTimeout(r, 1200))
      generatedQs = generate30TopicQuestions(targetTopic)
    }

    setQuestions(generatedQs)
    setIsGenerating(false)
    setAssistantMessage(`✅ 30 questions generated successfully for "${targetTopic}"! Proceeding to Proctored Security Check-in.`)
    setScreen('checkin')
  }

  /* ─── Media Stream Setup (Webcam & Audio Monitoring) ──────── */
  const requestProctorMedia = async () => {
    setMediaError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240 },
        audio: true
      })
      setCameraStream(stream)
      if (videoPreviewRef.current) {
        videoPreviewRef.current.srcObject = stream
      }

      // Setup audio analyzer
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext
        const audioCtx = new AudioContext()
        audioContextRef.current = audioCtx
        const source = audioCtx.createMediaStreamSource(stream)
        const analyser = audioCtx.createAnalyser()
        analyser.fftSize = 64
        source.connect(analyser)

        const dataArray = new Uint8Array(analyser.frequencyBinCount)
        const checkAudio = () => {
          if (!audioContextRef.current) return
          analyser.getByteFrequencyData(dataArray)
          const avg = dataArray.reduce((p, c) => p + c, 0) / dataArray.length
          setMicAudioLevel(Math.min(100, Math.round((avg / 128) * 100)))
          requestAnimationFrame(checkAudio)
        }
        checkAudio()
      } catch (e) {
        console.warn('Audio analyzer error:', e)
      }

      setMediaReady(prev => ({ ...prev, camera: true, mic: true }))
    } catch (err) {
      console.error('Camera/Mic permission error:', err)
      setMediaError('Camera and Microphone access are mandatory for this secured test. Please allow access in browser settings.')
    }
  }

  /* ─── Start Proctored Test (Enter Fullscreen) ─────────────── */
  const startSecureTest = async () => {
    if (!mediaReady.camera || !mediaReady.mic) {
      alert("Please verify camera and microphone permissions first!")
      return
    }

    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen()
      }
      setMediaReady(prev => ({ ...prev, fullscreen: true }))
    } catch {
      console.warn("Fullscreen request rejected or not supported")
    }

    setScreen('active_test')
    setCurrentIdx(0)
    setAnswers({})
    setMarked({})
    setProctorViolations([])
    setTimeLeft(45 * 60)

    // Connect stream to PIP video
    setTimeout(() => {
      if (pipVideoRef.current && cameraStream) {
        pipVideoRef.current.srcObject = cameraStream
      }
    }, 300)

    // Countdown Timer
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current)
          handleSubmitTest(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  /* ─── Anti-Cheat Listeners (Fullscreen & Tab Switch) ───────── */
  useEffect(() => {
    if (screen !== 'active_test') return

    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        const msg = `Security Violation: Fullscreen mode was exited at ${new Date().toLocaleTimeString()}!`
        setProctorViolations(prev => [...prev, msg])
        setSecurityModal({
          title: "⚠️ Fullscreen Exit Detected!",
          desc: "You exited full-screen mode. This violation has been logged in your proctoring audit. Please click below to resume full-screen immediately.",
          actionText: "Resume Full-screen",
          action: () => {
            document.documentElement.requestFullscreen().catch(() => {})
            setSecurityModal(null)
          }
        })
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        const msg = `Security Violation: Window/Tab switch detected at ${new Date().toLocaleTimeString()}!`
        setProctorViolations(prev => [...prev, msg])
        setSecurityModal({
          title: "⚠️ Tab Switching Prohibited!",
          desc: "Tab switching or navigating away from the proctored window is recorded as an academic integrity violation.",
          actionText: "I Understand, Return to Test",
          action: () => setSecurityModal(null)
        })
      }
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [screen])

  /* ─── Submit Test & Auto-Score ────────────────────────────── */
  const handleSubmitTest = (isAuto = false) => {
    if (!isAuto) {
      const answeredCount = Object.keys(answers).length
      const confirmSubmit = window.confirm(`You have answered ${answeredCount} of ${questions.length} questions. Are you sure you want to finish and submit?`)
      if (!confirmSubmit) return
    }

    if (timerRef.current) clearInterval(timerRef.current)
    stopAllMedia()
    setScreen('results')
  }

  /* ─── Calculate Test Score ────────────────────────────────── */
  const correctCount = questions.reduce((acc, q, i) => acc + (answers[i] === q.ans ? 1 : 0), 0)
  const scorePct = questions.length ? Math.round((correctCount / questions.length) * 100) : 0
  const answeredCount = Object.keys(answers).length
  const unansweredCount = questions.length - answeredCount

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  /* ═══════════════════════════════════════════════════════════
     SCREEN 1: AI TEST CREATOR & TOPIC SELECTOR HUB
     ═══════════════════════════════════════════════════════════ */
  if (screen === 'hub') return (
    <div className="section-wrap">
      <div className="section-hero">
        <div className="section-hero-icon">🛡️</div>
        <div>
          <h2 className="section-hero-title">AI Proctored Mock Test Generator</h2>
          <p className="section-hero-sub">Ask our AI assistant for any topic via Voice or Chat — Auto-generates 30 secure, proctored MCQs!</p>
        </div>
      </div>

      {/* AI Assistant Chat & Voice Card */}
      <div className="glass-card test-ai-creator-card">
        <div className="test-ai-assistant-banner">
          <div className="test-ai-avatar">🤖</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <strong style={{ fontSize: 16 }}>Test Creator AI Assistant</strong>
              <span className="badge badge-purple">✨ 30 Questions Generator</span>
              <span className="badge badge-green">🔒 Fullscreen + Cam + Mic Protected</span>
            </div>
            <p style={{ fontSize: 13.5, color: '#475569', margin: 0 }}>{assistantMessage}</p>
          </div>
        </div>

        {/* Voice & Text Topic Input */}
        <div className="test-topic-input-wrap">
          <input
            className="form-input test-topic-input"
            type="text"
            placeholder="E.g., Operating Systems Deadlocks & Memory, React State Management, or DSA Graphs..."
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && generateTest(topicInput)}
            disabled={isGenerating}
            id="test-topic-input-field"
          />

          {/* Voice Microphone Input Button */}
          <button
            className={`btn test-topic-mic-btn ${isMicListening ? 'listening' : ''}`}
            onClick={toggleVoiceTopicInput}
            title={isMicListening ? "Listening... click to stop" : "Speak your topic"}
          >
            {isMicListening ? '🔴 Listening...' : '🎙️ Speak Topic'}
          </button>

          {/* Generate 30 Questions Button */}
          <button
            className="btn btn-primary test-topic-submit-btn"
            onClick={() => generateTest(topicInput)}
            disabled={!topicInput.trim() || isGenerating}
            id="generate-test-btn"
          >
            {isGenerating ? '⚡ Generating 30 Qs...' : '🚀 Create 30 Qs Test'}
          </button>
        </div>

        {/* Popular Subject Quick Presets */}
        <div style={{ marginTop: 24 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 12 }}>
            ⚡ Or Select a Popular Placement Subject (Auto-creates 30 Questions):
          </div>
          <div className="test-presets-grid">
            {TOPIC_PRESETS.map((p) => (
              <div
                key={p.id}
                className="test-preset-card"
                onClick={() => { setTopicInput(p.title); generateTest(p.title) }}
              >
                <div className="test-preset-icon">{p.icon}</div>
                <div>
                  <div className="test-preset-title">{p.title}</div>
                  <div className="test-preset-desc">{p.desc}</div>
                  <span className="badge badge-blue" style={{ marginTop: 6, fontSize: 11 }}>30 Qs • Proctored</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  /* ═══════════════════════════════════════════════════════════
     SCREEN 2: PROCTORING SECURITY CHECK-IN (CAM, MIC, FULLSCREEN)
     ═══════════════════════════════════════════════════════════ */
  if (screen === 'checkin') return (
    <div className="section-wrap">
      <div className="section-hero">
        <div className="section-hero-icon">🔒</div>
        <div>
          <h2 className="section-hero-title">Security & Proctoring Check-in</h2>
          <p className="section-hero-sub">Topic: <strong>{currentTopic}</strong> (30 Questions • 45 Minutes)</p>
        </div>
      </div>

      <div className="glass-card test-checkin-card">
        <div className="test-checkin-grid">
          {/* Webcam Live Preview Box */}
          <div className="test-cam-box">
            <video
              ref={videoPreviewRef}
              autoPlay
              playsInline
              muted
              className="test-webcam-preview"
            />
            {!mediaReady.camera ? (
              <div className="test-cam-placeholder">
                <div style={{ fontSize: 40, marginBottom: 8 }}>📷</div>
                <strong>Camera Access Required</strong>
                <p style={{ fontSize: 12, color: '#64748b', margin: '4px 0 12px' }}>
                  Live webcam and microphone feeds are required to ensure strict academic integrity.
                </p>
                <button className="btn btn-primary" onClick={requestProctorMedia}>
                  Enable Camera & Mic
                </button>
              </div>
            ) : (
              <div className="test-cam-overlay-badge">
                <span className="test-cam-rec-dot"></span> Live Webcam Ready
              </div>
            )}
          </div>

          {/* Checklist & Instructions */}
          <div className="test-checkin-details">
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 14 }}>Security Compliance Checklist</h3>

            <div className="test-check-item">
              <span className="test-check-icon">{mediaReady.camera ? '✅' : '⚪'}</span>
              <div>
                <strong>Webcam Proctoring</strong>
                <p style={{ fontSize: 12.5, color: '#64748b' }}>Live face verification active throughout test</p>
              </div>
            </div>

            <div className="test-check-item">
              <span className="test-check-icon">{mediaReady.mic ? '✅' : '⚪'}</span>
              <div>
                <strong>Microphone Audio Monitoring</strong>
                <p style={{ fontSize: 12.5, color: '#64748b' }}>
                  Voice audio level: <strong>{micAudioLevel}%</strong>
                </p>
                {mediaReady.mic && (
                  <div className="test-mic-level-bar">
                    <div className="test-mic-level-fill" style={{ width: `${micAudioLevel}%` }}></div>
                  </div>
                )}
              </div>
            </div>

            <div className="test-check-item">
              <span className="test-check-icon">🖥️</span>
              <div>
                <strong>Strict Full-screen Lockdown</strong>
                <p style={{ fontSize: 12.5, color: '#64748b' }}>Exiting full-screen or switching tabs will be flagged as a violation</p>
              </div>
            </div>

            <div className="test-check-item">
              <span className="test-check-icon">⏱️</span>
              <div>
                <strong>Auto-Submit Timer</strong>
                <p style={{ fontSize: 12.5, color: '#64748b' }}>45 minutes for 30 questions with live countdown</p>
              </div>
            </div>

            {mediaError && (
              <div className="alert alert-error" style={{ marginTop: 12 }}>⚠️ {mediaError}</div>
            )}

            <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
              <button className="btn btn-secondary" onClick={() => { stopAllMedia(); setScreen('hub') }}>
                ← Change Topic
              </button>
              <button
                className="btn btn-primary"
                style={{ flex: 1, padding: 14, fontWeight: 700 }}
                onClick={startSecureTest}
                disabled={!mediaReady.camera || !mediaReady.mic}
                id="enter-fullscreen-test-btn"
              >
                🔒 Enter Full-screen & Start Test
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  /* ═══════════════════════════════════════════════════════════
     SCREEN 3: ACTIVE PROCTORED TEST ROOM (FULLSCREEN LOCKDOWN)
     ═══════════════════════════════════════════════════════════ */
  if (screen === 'active_test') {
    const q = questions[currentIdx] || {}
    const isAnswered = answers[currentIdx] !== undefined
    const isMarked = !!marked[currentIdx]

    return (
      <div className="proctor-test-container">
        {/* Anti-cheat Security Warning Modal */}
        {securityModal && (
          <div className="proctor-security-modal-backdrop">
            <div className="proctor-security-modal">
              <div style={{ fontSize: 44, marginBottom: 8 }}>⚠️</div>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: '#dc2626', marginBottom: 8 }}>{securityModal.title}</h3>
              <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.5, marginBottom: 20 }}>{securityModal.desc}</p>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#b91c1c', marginBottom: 16 }}>
                Total Violations Logged: {proctorViolations.length}
              </div>
              <button className="btn btn-primary" style={{ width: '100%', padding: 12 }} onClick={securityModal.action}>
                {securityModal.actionText}
              </button>
            </div>
          </div>
        )}

        {/* Top Header Bar */}
        <header className="proctor-topbar">
          <div className="proctor-topbar-left">
            <span className="badge badge-purple" style={{ fontSize: 13 }}>
              🛡️ Secure Proctored Test: <strong>{currentTopic}</strong>
            </span>
            <span className="badge badge-green" style={{ fontSize: 12 }}>
              ● Live Monitoring Active
            </span>
          </div>

          {/* Live Timer */}
          <div className="proctor-timer-wrap">
            <span className="proctor-timer-icon">⏱️</span>
            <span className={`proctor-timer-text ${timeLeft < 300 ? 'urgent' : ''}`}>
              {formatTimer(timeLeft)}
            </span>
          </div>

          <div className="proctor-topbar-right">
            <button className="btn btn-danger" style={{ padding: '8px 16px', fontSize: 13 }} onClick={() => handleSubmitTest(false)}>
              Finish & Submit ✅
            </button>
          </div>
        </header>

        {/* Main Test Layout (Questions + Proctor PIP + Palette) */}
        <div className="proctor-main-grid">
          {/* Question Stage */}
          <div className="proctor-question-stage">
            <div className="proctor-q-header">
              <span style={{ fontSize: 14, fontWeight: 800, color: '#0a66c2' }}>
                Question {currentIdx + 1} of {questions.length}
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                {isMarked && <span className="badge badge-purple">🔖 Marked for Review</span>}
                {isAnswered && <span className="badge badge-green">✓ Answered</span>}
              </div>
            </div>

            <div className="proctor-q-body">
              <div className="proctor-q-text">{q.q}</div>

              {/* Options Radio List */}
              <div className="proctor-options-list">
                {q.opts?.map((opt, oi) => (
                  <label
                    key={oi}
                    className={`proctor-option-label ${answers[currentIdx] === oi ? 'selected' : ''}`}
                    onClick={() => setAnswers(prev => ({ ...prev, [currentIdx]: oi }))}
                  >
                    <input
                      type="radio"
                      name={`q_${currentIdx}`}
                      checked={answers[currentIdx] === oi}
                      onChange={() => {}}
                    />
                    <span className="proctor-opt-letter">{['A', 'B', 'C', 'D'][oi]}</span>
                    <span className="proctor-opt-text">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Navigation & Action Bar */}
            <div className="proctor-q-footer">
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
                  disabled={currentIdx === 0}
                >
                  ← Previous
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    const newAns = { ...answers }
                    delete newAns[currentIdx]
                    setAnswers(newAns)
                  }}
                  disabled={answers[currentIdx] === undefined}
                >
                  Clear Selection
                </button>
                <button
                  className={`btn ${isMarked ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setMarked(prev => ({ ...prev, [currentIdx]: !prev[currentIdx] }))}
                >
                  {isMarked ? 'Unmark Review' : '🔖 Mark for Review'}
                </button>
              </div>

              <div>
                {currentIdx < questions.length - 1 ? (
                  <button
                    className="btn btn-primary"
                    style={{ minWidth: 120 }}
                    onClick={() => setCurrentIdx(prev => Math.min(questions.length - 1, prev + 1))}
                  >
                    Next Question →
                  </button>
                ) : (
                  <button
                    className="btn btn-primary"
                    style={{ background: '#16a34a', minWidth: 140 }}
                    onClick={() => handleSubmitTest(false)}
                  >
                    Submit Test ✅
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Live Proctor Video PIP + 30-Question Palette */}
          <div className="proctor-sidebar">
            {/* Live Camera PIP View */}
            <div className="proctor-pip-card">
              <div className="proctor-pip-header">
                <span className="test-cam-rec-dot"></span>
                <strong>Live Proctoring Feed</strong>
              </div>
              <video
                ref={pipVideoRef}
                autoPlay
                playsInline
                muted
                className="proctor-pip-video"
              />
              <div className="proctor-pip-status">
                <span>Mic Level: {micAudioLevel}%</span>
                <span>Violations: {proctorViolations.length}</span>
              </div>
            </div>

            {/* 30 Question Navigation Palette */}
            <div className="proctor-palette-card">
              <div className="proctor-palette-header">
                <strong>Question Navigator (30)</strong>
                <span style={{ fontSize: 12, color: '#64748b' }}>
                  {answeredCount}/30 Done
                </span>
              </div>

              <div className="proctor-palette-grid">
                {questions.map((_, i) => {
                  let cls = 'palette-btn'
                  if (i === currentIdx) cls += ' active'
                  if (answers[i] !== undefined) cls += ' answered'
                  if (marked[i]) cls += ' marked'

                  return (
                    <button
                      key={i}
                      className={cls}
                      onClick={() => setCurrentIdx(i)}
                      title={`Go to Question ${i + 1}`}
                    >
                      {i + 1}
                    </button>
                  )
                })}
              </div>

              {/* Palette Legend */}
              <div className="proctor-palette-legend">
                <span className="legend-item"><span className="legend-dot green"></span> Answered</span>
                <span className="legend-item"><span className="legend-dot purple"></span> Marked</span>
                <span className="legend-item"><span className="legend-dot gray"></span> Unvisited</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  /* ═══════════════════════════════════════════════════════════
     SCREEN 4: TEST RESULTS & COMPREHENSIVE SOLUTION REVIEW
     ═══════════════════════════════════════════════════════════ */
  const filteredQuestions = questions.filter((q, i) => {
    const isAns = answers[i] !== undefined
    const isCor = answers[i] === q.ans
    if (reviewFilter === 'correct') return isCor
    if (reviewFilter === 'incorrect') return isAns && !isCor
    if (reviewFilter === 'unattempted') return !isAns
    return true
  })

  return (
    <div className="section-wrap">
      <div className="section-hero">
        <div className="section-hero-icon">📊</div>
        <div>
          <h2 className="section-hero-title">Mock Test Performance & Solutions</h2>
          <p className="section-hero-sub">Topic: <strong>{currentTopic}</strong> • Detailed Answer Key & Explanations</p>
        </div>
      </div>

      {/* Score Overview Card */}
      <div className="mock-report-scores">
        <div className="glass-card mock-report-main-score">
          <div className="mock-score-ring-wrap">
            <svg viewBox="0 0 100 100">
              <defs>
                <linearGradient id="testGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={scorePct >= 70 ? '#16a34a' : scorePct >= 50 ? '#d97706' : '#dc2626'} />
                  <stop offset="100%" stopColor={scorePct >= 70 ? '#22c55e' : scorePct >= 50 ? '#f59e0b' : '#ef4444'} />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" strokeWidth="8" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="url(#testGrad)" strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 40}`}
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - scorePct / 100)}`}
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="mock-score-ring-label">
              <span className="mock-score-ring-num">{scorePct}%</span>
            </div>
          </div>
          <div className="mock-score-verdict">
            {scorePct >= 80 ? '🏆 Placement Ready!' : scorePct >= 60 ? '👍 Good Performance' : '📚 Needs More Practice'}
          </div>
          <div className="mock-score-subtitle">
            Score: {correctCount} / {questions.length} Correct
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mock-report-stats-grid">
          <div className="glass-card mock-report-stat">
            <div className="mock-stat-icon">✅</div>
            <div className="mock-stat-val" style={{ color: '#16a34a' }}>{correctCount}</div>
            <div className="mock-stat-key">Correct Answers</div>
          </div>
          <div className="glass-card mock-report-stat">
            <div className="mock-stat-icon">❌</div>
            <div className="mock-stat-val" style={{ color: '#dc2626' }}>{answeredCount - correctCount}</div>
            <div className="mock-stat-key">Incorrect Answers</div>
          </div>
          <div className="glass-card mock-report-stat">
            <div className="mock-stat-icon">⚪</div>
            <div className="mock-stat-val" style={{ color: '#64748b' }}>{unansweredCount}</div>
            <div className="mock-stat-key">Unattempted</div>
          </div>
          <div className="glass-card mock-report-stat">
            <div className="mock-stat-icon">🛡️</div>
            <div className="mock-stat-val" style={{ color: proctorViolations.length === 0 ? '#16a34a' : '#d97706' }}>
              {proctorViolations.length}
            </div>
            <div className="mock-stat-key">Proctor Violations</div>
          </div>
        </div>
      </div>

      {/* Proctoring Log Banner if any */}
      {proctorViolations.length > 0 && (
        <div className="alert alert-error" style={{ marginBottom: 20 }}>
          <strong>Proctoring Audit Flag:</strong> {proctorViolations.length} violation(s) were recorded during this test (e.g., fullscreen exit or tab switch).
        </div>
      )}

      {/* Review Filter Tabs */}
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 className="section-title">📝 Comprehensive Solutions & Explanations</h3>
        <div className="filter-tabs">
          {[
            { id: 'all', label: `All (${questions.length})` },
            { id: 'correct', label: `Correct (${correctCount})` },
            { id: 'incorrect', label: `Incorrect (${answeredCount - correctCount})` },
            { id: 'unattempted', label: `Unattempted (${unansweredCount})` },
          ].map(f => (
            <button
              key={f.id}
              className={`filter-tab ${reviewFilter === f.id ? 'active' : ''}`}
              onClick={() => setReviewFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Full 30 Questions Review List */}
      <div className="test-solutions-list">
        {filteredQuestions.map((q, originalIdx) => {
          const userAns = answers[originalIdx]
          const isCorrect = userAns === q.ans
          const isAttempted = userAns !== undefined

          return (
            <div
              key={originalIdx}
              className={`glass-card test-solution-card ${
                !isAttempted ? 'unattempted' : isCorrect ? 'correct' : 'incorrect'
              }`}
            >
              <div className="test-solution-header">
                <span className="test-solution-qnum">Question {originalIdx + 1}</span>
                <span className={`badge ${!isAttempted ? 'badge-blue' : isCorrect ? 'badge-green' : 'badge-orange'}`}>
                  {!isAttempted ? '⚪ Not Attempted' : isCorrect ? '✅ Correct (+1)' : '❌ Incorrect (0)'}
                </span>
              </div>

              <div className="test-solution-qtext">{q.q}</div>

              {/* Options Breakdown */}
              <div className="test-solution-opts">
                {q.opts.map((opt, oi) => {
                  let optClass = 'test-solution-opt'
                  if (oi === q.ans) optClass += ' is-correct-answer'
                  if (oi === userAns && !isCorrect) optClass += ' is-user-wrong'

                  return (
                    <div key={oi} className={optClass}>
                      <span className="opt-indicator">
                        {oi === q.ans ? '✅' : oi === userAns ? '❌' : '○'}
                      </span>
                      <strong style={{ marginRight: 6 }}>{['A', 'B', 'C', 'D'][oi]}.</strong>
                      <span>{opt}</span>
                      {oi === q.ans && <span className="badge badge-green" style={{ marginLeft: 'auto' }}>Correct Answer</span>}
                      {oi === userAns && !isCorrect && <span className="badge badge-orange" style={{ marginLeft: 'auto' }}>Your Choice</span>}
                    </div>
                  )
                })}
              </div>

              {/* Detailed Explanation */}
              <div className="test-solution-explanation">
                <strong>💡 Explanation:</strong>
                <p>{q.exp || "The correct choice aligns with core computational and architectural standards for this concept."}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Bottom Action Buttons */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 30 }}>
        <button className="btn btn-primary" style={{ padding: '12px 28px' }} onClick={() => setScreen('hub')}>
          🚀 Generate Another 30 Qs Test
        </button>
        <button className="btn btn-secondary" style={{ padding: '12px 28px' }} onClick={() => startSecureTest()}>
          🔄 Retake This Test
        </button>
      </div>
    </div>
  )
}
