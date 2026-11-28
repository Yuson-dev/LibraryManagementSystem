// 1. INHERITANCE & POLYMORPHISM
class User {
    constructor(id, name, role) {
        this.id = id;
        this.name = name;
        this.role = role;
    }
    // Polymorphism
    getDashboardUrl() {
        return 'dashboard.html'; 
    }
}

class Student extends User {
    constructor(id, name) {
        super(id, name, 'student');
    }
    getDashboardUrl() {
        return 'dashboard.html';
    }
}

class Librarian extends User {
    constructor(id, name) {
        super(id, name, 'librarian');
    }
    getDashboardUrl() {
        return 'librarian.html';
    }
}

// Admin inherits from Librarian (Multi-level Inheritance)
class Admin extends Librarian {
    constructor(id, name) {
        super(id, name);
        this.role = 'admin'; 
    }
    getDashboardUrl() {
        return 'admin.html';
    }
}

// ENCAPSULATION & ABSTRACTION
class Book {
    #available; // Private field

    constructor(id, title, author, available) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.#available = available;
    }

    isAvailable() {
        return this.#available;
    }

    // Abstraction
    async borrow(studentId) {
        if (!this.#available) throw new Error("Book is already borrowed.");
        
        const today = new Date().toISOString().split("T")[0];
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 7);

        // Database logic abstracted inside the class
        const { error } = await supabaseClient
            .from('borrowings')
            .insert([{ 
                book_id: this.id, 
                book_title: this.title, 
                student_id: studentId, 
                borrow_date: today, 
                due_date: dueDate.toISOString().split("T")[0],
                status: "Borrowed" 
            }]);

        if (error) throw error;

        await supabaseClient.from('books').update({ available: false }).eq('id', this.id);
        this.#available = false;
    }
}


// ASSOCIATION
class BorrowingRecord {
    constructor(id, student, book, borrowDate, status) {
        this.id = id;
        this.student = student; // This is a Student OBJECT
        this.book = book;       // This is a Book OBJECT
        this.borrowDate = borrowDate;
        this.status = status;
    }

    isOverdue() {
        if (this.status === 'Returned') return false;
        const dueDate = new Date(this.borrowDate);
        dueDate.setDate(dueDate.getDate() + 7); 
        return new Date() > dueDate;
    }
}