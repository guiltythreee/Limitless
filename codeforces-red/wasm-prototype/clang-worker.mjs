/*
 * Module-worker adapter for the pinned Simfeo Clang/WASI runtime.
 * Keeps the prototype page's stable message contract while the runtime itself
 * executes in a dedicated classic Worker that can be terminated on timeout.
 */
const CPP_HEADERS = [
  "algorithm",
  "any",
  "array",
  "atomic",
  "bitset",
  "charconv",
  "chrono",
  "codecvt",
  "complex",
  "condition_variable",
  "deque",
  "exception",
  "execution",
  "filesystem",
  "forward_list",
  "fstream",
  "functional",
  "future",
  "initializer_list",
  "iomanip",
  "ios",
  "iosfwd",
  "iostream",
  "istream",
  "iterator",
  "limits",
  "list",
  "locale",
  "map",
  "memory",
  "memory_resource",
  "mutex",
  "new",
  "numeric",
  "optional",
  "ostream",
  "queue",
  "random",
  "ratio",
  "regex",
  "scoped_allocator",
  "set",
  "shared_mutex",
  "sstream",
  "stack",
  "stdexcept",
  "streambuf",
  "string",
  "string_view",
  "strstream",
  "system_error",
  "thread",
  "tuple",
  "typeindex",
  "typeinfo",
  "type_traits",
  "unordered_map",
  "unordered_set",
  "utility",
  "valarray",
  "variant",
  "vector",
  "cassert",
  "ccomplex",
  "cctype",
  "cerrno",
  "cfenv",
  "cfloat",
  "cinttypes",
  "ciso646",
  "cstdalign",
  "cstdbool",
  "climits",
  "clocale",
  "cmath",
  "csetjmp",
  "csignal",
  "cstdarg",
  "cstddef",
  "cstdint",
  "cstdio",
  "cstdlib",
  "cstring",
  "ctgmath",
  "ctime",
  "cuchar",
  "cwchar",
  "cwctype"
].map((header) => `#include <${header}>\n`).join("") +
  // libstdc++ helpers that G++ solutions commonly rely on.
  "namespace std {\n" +
  "template <class T> constexpr int __lg(T n) { return 63 - __builtin_clzll(static_cast<unsigned long long>(n)); }\n" +
  "template <class T> constexpr T __gcd(T a, T b) { while (b) { T t = a % b; a = b; b = t; } return a; }\n" +
  "}\n";

let runtimeWorker = null;
const PBDS_HEADER = String.raw`#pragma once
// Offline stand-in for the GCC PBDS order-statistics tree (ordered_set).
// A treap. Codeforces uses the real library; this only serves local runs.
#include <cstddef>
#include <functional>
#include <iterator>
#include <utility>

namespace __gnu_pbds {
struct null_type {};
struct rb_tree_tag {};
struct splay_tree_tag {};
template <class, class, class, class> struct tree_order_statistics_node_update {};
template <class, class, class, class> struct null_node_update {};

template <class Key, class Mapped, class Cmp = std::less<Key>, class Tag = rb_tree_tag,
          template <class, class, class, class> class Update = null_node_update>
class tree;

namespace detail {
template <class Key, class Mapped> struct value_of {
  using type = std::pair<const Key, Mapped>;
  static const Key& key(const type& v) { return v.first; }
};
template <class Key> struct value_of<Key, null_type> {
  using type = const Key;
  static const Key& key(const Key& v) { return v; }
};
}  // namespace detail

template <class Key, class Mapped, class Cmp, class Tag,
          template <class, class, class, class> class Update>
class tree {
  using traits = detail::value_of<Key, Mapped>;

 public:
  using key_type = Key;
  using mapped_type = Mapped;
  using value_type = typename traits::type;
  using size_type = std::size_t;

 private:
  struct Node {
    value_type value;
    Node *left = nullptr, *right = nullptr, *parent = nullptr;
    size_type size = 1;
    unsigned priority;
    Node(const value_type& v, unsigned p) : value(v), priority(p) {}
  };
  Node* root = nullptr;
  Cmp cmp;
  unsigned seed = 2463534242u;

  static size_type count(const Node* n) { return n ? n->size : 0; }
  static const Key& key_of(const Node* n) { return traits::key(n->value); }
  static Node* first(Node* n) { while (n && n->left) n = n->left; return n; }
  static Node* last(Node* n) { while (n && n->right) n = n->right; return n; }
  static Node* next(Node* n) {
    if (n->right) return first(n->right);
    while (n->parent && n->parent->right == n) n = n->parent;
    return n->parent;
  }
  static Node* prev(Node* n) {
    if (n->left) return last(n->left);
    while (n->parent && n->parent->left == n) n = n->parent;
    return n->parent;
  }
  // Lift x above its parent, keeping order and subtree sizes.
  void rotate_up(Node* x) {
    Node *p = x->parent, *g = p->parent;
    if (p->left == x) {
      p->left = x->right;
      if (x->right) x->right->parent = p;
      x->right = p;
    } else {
      p->right = x->left;
      if (x->left) x->left->parent = p;
      x->left = p;
    }
    p->parent = x;
    x->parent = g;
    if (!g) root = x;
    else if (g->left == p) g->left = x;
    else g->right = x;
    x->size = p->size;
    p->size = 1 + count(p->left) + count(p->right);
  }
  static Node* clone(const Node* n, Node* parent) {
    if (!n) return nullptr;
    Node* c = new Node(n->value, n->priority);
    c->parent = parent;
    c->size = n->size;
    c->left = clone(n->left, c);
    c->right = clone(n->right, c);
    return c;
  }
  static void destroy(Node* n) {
    if (!n) return;
    destroy(n->left);
    destroy(n->right);
    delete n;
  }
  void remove(Node* n) {
    while (n->left || n->right) {
      Node* c = !n->left ? n->right
                : !n->right ? n->left
                : n->left->priority > n->right->priority ? n->left : n->right;
      rotate_up(c);
    }
    Node* p = n->parent;
    if (!p) root = nullptr;
    else if (p->left == n) p->left = nullptr;
    else p->right = nullptr;
    for (; p; p = p->parent) --p->size;
    delete n;
  }
  Node* lower_node(const Key& k) const {
    Node *n = root, *best = nullptr;
    while (n) {
      if (!cmp(key_of(n), k)) { best = n; n = n->left; }
      else n = n->right;
    }
    return best;
  }
  Node* upper_node(const Key& k) const {
    Node *n = root, *best = nullptr;
    while (n) {
      if (cmp(k, key_of(n))) { best = n; n = n->left; }
      else n = n->right;
    }
    return best;
  }
  Node* find_node(const Key& k) const {
    Node* n = lower_node(k);
    return n && !cmp(k, key_of(n)) ? n : nullptr;
  }

  template <bool Reverse> class Iter {
    Node* node = nullptr;
    const tree* owner = nullptr;
    friend class tree;
    Iter(Node* n, const tree* t) : node(n), owner(t) {}
    void forward() { node = Reverse ? prev(node) : next(node); }
    void backward() {
      if (node) node = Reverse ? next(node) : prev(node);
      else node = Reverse ? first(owner->root) : last(owner->root);
    }

   public:
    using iterator_category = std::bidirectional_iterator_tag;
    using value_type = typename traits::type;
    using difference_type = std::ptrdiff_t;
    using pointer = value_type*;
    using reference = value_type&;
    Iter() = default;
    reference operator*() const { return node->value; }
    pointer operator->() const { return &node->value; }
    Iter& operator++() { forward(); return *this; }
    Iter operator++(int) { Iter old = *this; forward(); return old; }
    Iter& operator--() { backward(); return *this; }
    Iter operator--(int) { Iter old = *this; backward(); return old; }
    bool operator==(const Iter& o) const { return node == o.node; }
    bool operator!=(const Iter& o) const { return node != o.node; }
  };

 public:
  using iterator = Iter<false>;
  using const_iterator = Iter<false>;
  using reverse_iterator = Iter<true>;
  using point_iterator = iterator;

  tree() = default;
  template <class It> tree(It from, It to) { for (; from != to; ++from) insert(*from); }
  tree(const tree& o) : root(clone(o.root, nullptr)), cmp(o.cmp), seed(o.seed) {}
  tree(tree&& o) noexcept : root(o.root), cmp(o.cmp), seed(o.seed) { o.root = nullptr; }
  tree& operator=(tree o) { swap(o); return *this; }
  ~tree() { destroy(root); }

  void swap(tree& o) { std::swap(root, o.root); std::swap(cmp, o.cmp); std::swap(seed, o.seed); }
  void clear() { destroy(root); root = nullptr; }
  size_type size() const { return count(root); }
  bool empty() const { return !root; }
  iterator begin() const { return iterator(first(root), this); }
  iterator end() const { return iterator(nullptr, this); }
  reverse_iterator rbegin() const { return reverse_iterator(last(root), this); }
  reverse_iterator rend() const { return reverse_iterator(nullptr, this); }
  iterator lower_bound(const Key& k) const { return iterator(lower_node(k), this); }
  iterator upper_bound(const Key& k) const { return iterator(upper_node(k), this); }
  iterator find(const Key& k) const { return iterator(find_node(k), this); }

  std::pair<iterator, bool> insert(const value_type& v) {
    const Key& k = traits::key(v);
    Node *parent = nullptr, *n = root;
    bool went_left = false;
    while (n) {
      parent = n;
      if (cmp(k, key_of(n))) { went_left = true; n = n->left; }
      else if (cmp(key_of(n), k)) { went_left = false; n = n->right; }
      else return {iterator(n, this), false};
    }
    seed ^= seed << 13; seed ^= seed >> 17; seed ^= seed << 5;
    Node* added = new Node(v, seed);
    added->parent = parent;
    if (!parent) root = added;
    else if (went_left) parent->left = added;
    else parent->right = added;
    for (Node* p = parent; p; p = p->parent) ++p->size;
    while (added->parent && added->parent->priority < added->priority) rotate_up(added);
    return {iterator(added, this), true};
  }
  bool erase(const Key& k) {
    Node* n = find_node(k);
    if (!n) return false;
    remove(n);
    return true;
  }
  iterator erase(iterator it) {
    Node* after = next(it.node);
    remove(it.node);
    return iterator(after, this);
  }

  // Map form only: tree[key] creates a default value when the key is new.
  template <class M = Mapped> M& operator[](const Key& k) {
    return insert(value_type(k, M())).first->second;
  }

  // Number of keys strictly before k.
  size_type order_of_key(const Key& k) const {
    size_type before = 0;
    const Node* n = root;
    while (n) {
      if (cmp(k, key_of(n))) n = n->left;
      else if (cmp(key_of(n), k)) { before += count(n->left) + 1; n = n->right; }
      else return before + count(n->left);
    }
    return before;
  }
  // Zero-based; end() when out of range.
  iterator find_by_order(size_type index) const {
    Node* n = root;
    while (n) {
      size_type left = count(n->left);
      if (index < left) n = n->left;
      else if (index == left) break;
      else { index -= left + 1; n = n->right; }
    }
    return iterator(n, this);
  }
};
}  // namespace __gnu_pbds
`;

let activeRun = false;
let programReady = false;
let compileTimer = null;
let executionTimer = null;
const COMPILE_TIMEOUT_MS = 120000;
const EXECUTION_TIMEOUT_MS = 10000;

function clearRunTimers() {
  clearTimeout(compileTimer);
  clearTimeout(executionTimer);
  compileTimer = null;
  executionTimer = null;
}

function terminateTimedOutRun(stage) {
  const worker = runtimeWorker;
  runtimeWorker = null;
  worker?.terminate();
  activeRun = false;
  const compiled = programReady;
  programReady = false;
  clearRunTimers();
  self.postMessage({
    type: 'done',
    compileStatus: compiled ? 'success' : 'failed',
    exitCode: 124,
    reason: 'timeout',
    message: stage === 'compile'
      ? 'Local compilation exceeded the 120 second time limit.'
      : 'Program execution exceeded the 10 second time limit.',
  });
}

function spawnRuntimeWorker() {
  const worker = new Worker(new URL("./worker.js", import.meta.url));
  worker.onmessage = ({ data }) => {
    // A cancelled or timed-out worker may already have queued a message. Never
    // let a stale run mutate the state or output of a newer run.
    if (runtimeWorker !== worker || !activeRun) return;
    if (data?.id === "write") {
      self.postMessage({ type: "output", stream: "system", text: String(data.data || "") });
      return;
    }
    if (data?.id === "program-output") {
      self.postMessage({
        type: "output",
        stream: data.data?.stream === "stderr" ? "stderr" : "stdout",
        text: String(data.data?.text || ""),
      });
      return;
    }
    if (data?.id === "program-ready") {
      programReady = true;
      clearTimeout(compileTimer);
      compileTimer = null;
      executionTimer = setTimeout(() => terminateTimedOutRun('execution'), EXECUTION_TIMEOUT_MS);
      self.postMessage({ type: "status", status: "ready" });
      return;
    }
    if (data?.id === "done") {
      clearRunTimers();
      activeRun = false;
      self.postMessage({
        type: "done",
        compileStatus: data.data?.compileFailed || (!programReady && !data.data?.compiledOnly) ? "failed" : "success",
        exitCode: Number.isInteger(data.data?.code) ? data.data.code : 1,
        reason: data.data?.reason || null,
        message: data.data?.message || "",
        stdout: data.data?.stdout || "",
        stderr: data.data?.stderr || "",
        memory: data.data?.memory || null,
      });
      return;
    }
    if (data?.id === "stdin-request") self.postMessage({ type: "stdin-request" });
  };
  worker.onerror = (event) => {
    if (runtimeWorker !== worker || !activeRun) return;
    clearRunTimers();
    activeRun = false;
    self.postMessage({
      type: "done",
      compileStatus: "failed",
      exitCode: 1,
      message: event.message || "WASI runtime worker failed.",
    });
    worker.terminate();
    if (runtimeWorker === worker) runtimeWorker = null;
  };
  runtimeWorker = worker;
  return worker;
}

self.onmessage = ({ data }) => {
  if (data?.type === "cancel") {
    clearRunTimers();
    runtimeWorker?.terminate();
    runtimeWorker = null;
    activeRun = false;
    programReady = false;
    self.postMessage({ type: "cancelled" });
    return;
  }
  if (data?.type !== "run") return;
  if (activeRun) {
    self.postMessage({
      type: "done",
      compileStatus: "failed",
      exitCode: 1,
      message: "A local compiler run is already active.",
    });
    return;
  }

  activeRun = true;
  programReady = false;
  clearRunTimers();
  compileTimer = setTimeout(() => terminateTimedOutRun('compile'), COMPILE_TIMEOUT_MS);
  self.postMessage({ type: "status", status: "compiling" });
  const code = String(data.code || '');
  const stdin = String(data.stdin || '');
  const encoder = new TextEncoder();
  if (encoder.encode(code).byteLength > 256 * 1024) {
    clearRunTimers();
    activeRun = false;
    self.postMessage({ type: 'done', compileStatus: 'failed', exitCode: 1,
      message: 'Source file exceeds the 256 KiB per-file limit.' });
    return;
  }
  if (encoder.encode(stdin).byteLength > 1024 * 1024) {
    clearRunTimers();
    activeRun = false;
    self.postMessage({ type: 'done', compileStatus: 'failed', exitCode: 1,
      message: 'Standard input exceeds the 1 MiB input limit.' });
    return;
  }
  if (Array.isArray(data.files) && (data.files.length === 0 || data.files.length > 32)) {
    clearRunTimers();
    activeRun = false;
    self.postMessage({ type: 'done', compileStatus: 'failed', exitCode: 1,
      message: 'Project must contain between 1 and 32 user files.' });
    return;
  }
  const requestedOutput = Number(data.outputLimitChars);
  const maxOutputBytes = Number.isSafeInteger(requestedOutput)
    ? Math.min(Math.max(requestedOutput, 256), 200000)
    : 200000;

  const worker = runtimeWorker || spawnRuntimeWorker();
  const projectFiles = Array.isArray(data.files)
    ? data.files.slice()
    : [{ path: "main.cpp", content: code }];
  if (!projectFiles.some((file) => file.path === "bits/stdc++.h")) {
    projectFiles.push({ path: "bits/stdc++.h", content: CPP_HEADERS, virtual: true });
  }
  // GCC's ordered_set headers, replaced by a local stand-in.
  for (const [path, content] of [
    ["ext/pb_ds/assoc_container.hpp", PBDS_HEADER],
    ["ext/pb_ds/tree_policy.hpp", "#pragma once\n#include <ext/pb_ds/assoc_container.hpp>\n"],
  ]) {
    if (!projectFiles.some((file) => file.path === path)) {
      projectFiles.push({ path, content, virtual: true });
    }
  }
  worker.postMessage({
    id: "run",
    data: {
      compileOnly: data.compileOnly === true,
      files: projectFiles,
      stdin,
      args: "",
      options: {
        std: "gnu++17",
        opt: 2,
        flags: "",
        threads: false,
        debug: false,
        maxMemoryBytes: 256 * 1024 * 1024,
        maxOutputBytes,
      },
    },
  });
};
