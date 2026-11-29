// ==========================================
// 1. INHERITANCE & POLYMORPHISM
// ==========================================
class User {
    constructor(id, name, role) {
        this.id = id;
        this.name = name;
        this.role = role;
    }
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

class Admin extends Librarian {
    constructor(id, name) {
        super(id, name);
        this.role = 'admin'; 
    }
    getDashboardUrl() {
        return 'admin.html';
    }
}

// ==========================================
// 2. ENCAPSULATION & ABSTRACTION
// ==========================================
class Book {
    #available; 

    constructor(id, title, author, available) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.#available = available;
    }

    isAvailable() {
        return this.#available;
    }

    // UPDATED: Now accepts studentName
    async borrow(studentId, studentName) {
        if (!this.#available) throw new Error("Book is already borrowed.");
        
        const today = new Date().toISOString().split("T")[0];
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 7);

        const { error } = await supabaseClient
            .from('borrowings')
            .insert([{ 
                book_id: this.id, 
                book_title: this.title, 
                student_id: studentId, 
                student_name: studentName, // ADDED THIS
                borrow_date: today, 
                due_date: dueDate.toISOString().split("T")[0],
                status: "Borrowed" 
            }]);

        if (error) throw error;

        await supabaseClient.from('books').update({ available: false }).eq('id', this.id);
        this.#available = false;
    }
}

// ==========================================
// 3. ASSOCIATION
// ==========================================
class BorrowingRecord {
    constructor(id, student, book, borrowDate, status) {
        this.id = id;
        this.student = student; 
        this.book = book;       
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