import { Component } from '@angular/core';

interface Book {
  id?: number | string, //  union "|"  
  name:string,
  price: number ,
  quantity : number,
  bookPic : string,
  author : string
}

@Component({
  imports: [],
  selector: 'app-book-list',
  styleUrl: './book-list.css',
  templateUrl: './book-list.html',
})
export class BookList {
books: Book[] = [
  {
    author: 'James Clear',
    price: 1650,
    bookPic: 'https://covers.openlibrary.org/b/isbn/9780593189641-L.jpg',
    name: 'Atomic Habits',
    quantity: 25,
    id: 1
  },
  {
    author: 'Robert C. Martin',
    price: 3200,
    bookPic: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQrpxaRPxe_R-1-Y9knS44-8LqF6yoGqfQyFoUnn4DaqtjoezA3bBbuh8PLIdGgxHNSAMjNHKm_BZ1dXMAfEY8R8p4JkaBwd3HxpKSeg&s',
    name: 'Clean Code',
    quantity: 12,
    id: 2
  },
  {
    author: 'Andy Hunt & Dave Thomas',
    price: 3500,
    bookPic: 'https://covers.openlibrary.org/b/isbn/9780201616224-L.jpg',
    name: 'The Pragmatic Programmer',
    quantity: 10,
    id: 3
  },
  {
    author: 'Cal Newport',
    price: 1500,
    bookPic: 'https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg',
    name: 'Deep Work',
    quantity: 18,
    id: 4
  },
  {
    author: 'Martin Kleppmann',
    price: 4200,
    bookPic: 'https://covers.openlibrary.org/b/isbn/9781449373320-L.jpg',
    name: 'Designing Data-Intensive Applications',
    quantity: 8,
    id: 5
  },
  {
    author: 'Daniel Kahneman',
    price: 1800,
    bookPic: 'https://covers.openlibrary.org/b/isbn/9780141033570-L.jpg',
    name: 'Thinking, Fast and Slow',
    quantity: 15,
    id: 6
  },
  {
    author: 'Paulo Coelho',
    price: 1100,
    bookPic: 'https://covers.openlibrary.org/b/isbn/9780722532935-L.jpg',
    name: 'The Alchemist',
    quantity: 30,
    id: 7
  },
  {
    author: 'George Orwell',
    price: 950,
    bookPic: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUCInivYWrbilR2eerZ4cX0oAIhz6W7bV2h2AdPr2t5q-GFIg0SC5fwpUm&s=10',
    name: '1984',
    quantity: 22,
    id: 8
  },
  {
    author: 'Frank Herbert',
    price: 1750,
    bookPic: 'https://covers.openlibrary.org/b/isbn/9780441013593-L.jpg',
    name: 'Dune',
    quantity: 14,
    id: 9
  },
  {
    author: 'Chris Voss',
    price: 1600,
    bookPic: 'https://covers.openlibrary.org/b/isbn/9780062407801-L.jpg',
    name: 'Never Split the Difference',
    quantity: 16,
    id: 10
  }
];

}
