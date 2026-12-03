// 2. Describe the book (variables with basic types)
const title: string = "The Master and Margarita";
const author: string = "Mikhail Bulgakov";
const isAvailable: boolean = true;

// 3.1. Regular function: takes two strings, returns a string
function getBookInfo(bookTitle: string, bookAuthor: string): string {
    return `${bookTitle} — ${bookAuthor}`;
}

// 3.2. Arrow function: takes a boolean, returns a string
const getAvailabilityMessage = (available: boolean): string => {
    return available ? "The book is available" : "The book is checked out";
};

// 4. Call the functions and print the results to the console
console.log(getBookInfo(title, author));
console.log(getAvailabilityMessage(isAvailable));
console.log(getAvailabilityMessage(false));