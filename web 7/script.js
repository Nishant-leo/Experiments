const books = [
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        price: 299,
        image: "https://m.media-amazon.com/images/I/81af+MCATTL.jpg"
    },
    {
        title: "Atomic Habits",
        author: "James Clear",
        price: 499,
        image: "https://m.media-amazon.com/images/I/91bYsX41DVL.jpg"
    },
    {
        title: "Harry Potter",
        author: "J.K. Rowling",
        price: 699,
        image: "https://m.media-amazon.com/images/I/81YOuOGFCJL.jpg"
    },
    {
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: 350,
        image: "https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg"
    }
];

function displayBooks(bookArray) {
    const bookList = document.getElementById("bookList");
    bookList.innerHTML = ""; 

    bookArray.forEach(book => {
        bookList.innerHTML += `
            <div class="col-md-3 mb-4">
                <div class="card book-card p-2">
                    <img src="${book.image}" class="card-img-top" style="height:250px; object-fit:cover;">
                    <div class="card-body">
                        <h5 class="card-title">${book.title}</h5>
                        <p class="card-text"><strong>Author:</strong> ${book.author}</p>
                        <p class="text-success fw-bold">₹${book.price}</p>
                        <a href="#" class="btn btn-primary w-100">View</a>
                    </div>
                </div>
            </div>`;
    });
}

function applyFilters() {
    let filteredBooks = [...books];

    const searchText = document.getElementById("searchBox").value.toLowerCase();
    filteredBooks = filteredBooks.filter(book =>
        book.title.toLowerCase().includes(searchText)
    );

    const sortValue = document.getElementById("sortPrice").value;

    if (sortValue === "low") {
        filteredBooks.sort((a, b) => a.price - b.price);
    } else if (sortValue === "high") {
        filteredBooks.sort((a, b) => b.price - a.price);
    }

    displayBooks(filteredBooks);
}

document.getElementById("searchBox").addEventListener("keyup", applyFilters);
document.getElementById("sortPrice").addEventListener("change", applyFilters);

displayBooks(books);