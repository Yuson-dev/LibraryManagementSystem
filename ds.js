class ListNode {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }
    insertAtHead(data) {
        const node = new ListNode(data);
        node.next = this.head;
        this.head = node;
        this.size++;
        return node;
    }
    append(data) {
        const node = new ListNode(data);
        if (!this.head) {
            this.head = node;
        } else {
            let curr = this.head;
            while (curr.next) curr = curr.next;
            curr.next = node;
        }
        this.size++;
        return node;
    }
    remove(predicate) {
        if (!this.head) return false;
        if (predicate(this.head.data)) {
            this.head = this.head.next;
            this.size--;
            return true;
        }
        let curr = this.head;
        while (curr.next) {
            if (predicate(curr.next.data)) {
                curr.next = curr.next.next;
                this.size--;
                return true;
            }
            curr = curr.next;
        }
        return false;
    }
    find(predicate) {
        let curr = this.head;
        while (curr) {
            if (predicate(curr.data)) return curr.data;
            curr = curr.next;
        }
        return null;
    }
    toArray() {
        const out = [];
        let curr = this.head;
        while (curr) {
            out.push(curr.data);
            curr = curr.next;
        }
        return out;
    }
}

class Stack {
    constructor() { this.items = []; }
    push(item) { this.items.push(item); }
    pop()       { return this.items.length ? this.items.pop() : null; }
    peek()      { return this.items.length ? this.items[this.items.length - 1] : null; }
    isEmpty()   { return this.items.length === 0; }
    size()      { return this.items.length; }
    toArray()   { return this.items.slice(); }
}

class Queue {
    constructor() { this.items = []; }
    enqueue(item) { this.items.push(item); }
    dequeue()     { return this.items.length ? this.items.shift() : null; }
    front()       { return this.items.length ? this.items[0] : null; }
    isEmpty()     { return this.items.length === 0; }
    size()        { return this.items.length; }
    toArray()     { return this.items.slice(); }
}

class HashSet {
    constructor(bucketCount = 32) {
        this.buckets = new Array(bucketCount);
        for (let i = 0; i < bucketCount; i++) this.buckets[i] = [];
        this.bucketCount = bucketCount;
        this.size = 0;
    }
    _hash(key) {
        const str = String(key);
        let h = 0;
        for (let i = 0; i < str.length; i++) {
            h = (h * 31 + str.charCodeAt(i)) | 0;
        }
        return Math.abs(h) % this.bucketCount;
    }
    add(key) {
        const idx = this._hash(key);
        const bucket = this.buckets[idx];
        if (!bucket.includes(key)) {
            bucket.push(key);
            this.size++;
            return true;
        }
        return false;
    }
    has(key) {
        const idx = this._hash(key);
        return this.buckets[idx].includes(key);
    }
    delete(key) {
        const idx = this._hash(key);
        const bucket = this.buckets[idx];
        const i = bucket.indexOf(key);
        if (i !== -1) {
            bucket.splice(i, 1);
            this.size--;
            return true;
        }
        return false;
    }
    toArray() {
        const out = [];
        for (const bucket of this.buckets) for (const k of bucket) out.push(k);
        return out;
    }
}

class BSTNode {
    constructor(key, data) {
        this.key = key;
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

class BinarySearchTree {
    constructor() {
        this.root = null;
        this.size = 0;
    }
    insert(key, data) {
        const node = new BSTNode(key, data);
        if (!this.root) {
            this.root = node;
            this.size++;
            return;
        }
        let curr = this.root;
        while (true) {
            if (key < curr.key) {
                if (!curr.left) { curr.left = node; break; }
                curr = curr.left;
            } else if (key > curr.key) {
                if (!curr.right) { curr.right = node; break; }
                curr = curr.right;
            } else {
                curr.data = data;
                return;
            }
        }
        this.size++;
    }
    search(key) {
        let curr = this.root;
        while (curr) {
            if (key === curr.key) return curr.data;
            curr = key < curr.key ? curr.left : curr.right;
        }
        return null;
    }
    inOrder() {
        const out = [];
        const walk = (node) => {
            if (!node) return;
            walk(node.left);
            out.push(node.data);
            walk(node.right);
        };
        walk(this.root);
        return out;
    }
    preOrder() {
        const out = [];
        const walk = (node) => {
            if (!node) return;
            out.push(node.data);
            walk(node.left);
            walk(node.right);
        };
        walk(this.root);
        return out;
    }
}

class Graph {
    constructor() {
        this.adjacency = {};
    }
    addNode(node) {
        if (!this.adjacency[node]) this.adjacency[node] = [];
    }
    addEdge(a, b) {
        this.addNode(a);
        this.addNode(b);
        if (!this.adjacency[a].includes(b)) this.adjacency[a].push(b);
        if (!this.adjacency[b].includes(a)) this.adjacency[b].push(a);
    }
    bfs(start) {
        if (!this.adjacency[start]) return [];
        const visited = new HashSet();
        const queue = new Queue();
        const order = [];
        queue.enqueue(start);
        visited.add(start);
        while (!queue.isEmpty()) {
            const curr = queue.dequeue();
            order.push(curr);
            for (const neighbor of this.adjacency[curr]) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.enqueue(neighbor);
                }
            }
        }
        return order;
    }
    shortestPath(a, b) {
        if (a === b) return [a];
        if (!this.adjacency[a] || !this.adjacency[b]) return null;
        const visited = new HashSet();
        const queue = new Queue();
        const parent = {};
        queue.enqueue(a);
        visited.add(a);
        parent[a] = null;
        while (!queue.isEmpty()) {
            const curr = queue.dequeue();
            if (curr === b) {
                const path = [];
                let n = b;
                while (n !== null) { path.unshift(n); n = parent[n]; }
                return path;
            }
            for (const neighbor of this.adjacency[curr]) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    parent[neighbor] = curr;
                    queue.enqueue(neighbor);
                }
            }
        }
        return null;
    }
}

function bubbleSort(arr, compare) {
    const a = arr.slice();
    for (let i = 0; i < a.length - 1; i++) {
        let swapped = false;
        for (let j = 0; j < a.length - 1 - i; j++) {
            if (compare(a[j], a[j + 1]) > 0) {
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return a;
}

function linearSearch(arr, predicate) {
    for (let i = 0; i < arr.length; i++) {
        if (predicate(arr[i])) return arr[i];
    }
    return null;
}

function binarySearch(sortedArr, target, getKey) {
    let lo = 0, hi = sortedArr.length - 1;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        const key = getKey(sortedArr[mid]);
        if (key === target) return sortedArr[mid];
        if (key < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return null;
}

window.LinkedList = LinkedList;
window.Stack = Stack;
window.Queue = Queue;
window.HashSet = HashSet;
window.BinarySearchTree = BinarySearchTree;
window.Graph = Graph;
window.DS = { LinkedList, Stack, Queue, HashSet, BinarySearchTree, Graph,
              bubbleSort, linearSearch, binarySearch };