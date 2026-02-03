import { Book } from '../types';

export const books: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '9780743273565',
    genre: 'Classic',
    publicationDate: '1925-04-10',
    coverUrl: 'https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'A novel of the Jazz Age that follows the mysterious millionaire Jay Gatsby and his obsession with the beautiful Daisy Buchanan.'
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    isbn: '9780061120084',
    genre: 'Classic',
    publicationDate: '1960-07-11',
    coverUrl: 'https://images.pexels.com/photos/2099266/pexels-photo-2099266.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'The story of young Scout Finch and her father, lawyer Atticus Finch, defending a Black man accused of raping a white woman in the American South.'
  },
  {
    id: '3',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    isbn: '9780547928227',
    genre: 'Fantasy',
    publicationDate: '1937-09-21',
    coverUrl: 'https://images.pexels.com/photos/1693645/pexels-photo-1693645.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'The adventure of Bilbo Baggins, a hobbit who embarks on an unexpected journey with a group of dwarves to reclaim their mountain home from a dragon.'
  },
  {
    id: '4',
    title: 'Dune',
    author: 'Frank Herbert',
    isbn: '9780441172719',
    genre: 'Science Fiction',
    publicationDate: '1965-08-01',
    coverUrl: 'https://images.pexels.com/photos/3954635/pexels-photo-3954635.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Set in the distant future amidst a feudal interstellar society, Dune tells the story of young Paul Atreides, whose family accepts stewardship of the desert planet Arrakis.'
  },
  {
    id: '5',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    isbn: '9780141439518',
    genre: 'Romance',
    publicationDate: '1813-01-28',
    coverUrl: 'https://images.pexels.com/photos/2041556/pexels-photo-2041556.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'The story follows the main character Elizabeth Bennet as she deals with issues of manners, upbringing, morality, education, and marriage in the society of the landed gentry of early 19th-century England.'
  },
  {
    id: '6',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    isbn: '9780316769488',
    genre: 'Coming-of-age',
    publicationDate: '1951-07-16',
    coverUrl: 'https://images.pexels.com/photos/1769407/pexels-photo-1769407.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'The story of Holden Caulfield, a teenage boy who has been expelled from prep school and is wandering around New York City.'
  },
  {
    id: '7',
    title: 'Brave New World',
    author: 'Aldous Huxley',
    isbn: '9780060850524',
    genre: 'Science Fiction',
    publicationDate: '1932-01-01',
    coverUrl: 'https://images.pexels.com/photos/1765033/pexels-photo-1765033.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'A dystopian novel set in a futuristic World State, inhabited by genetically modified citizens and an intelligence-based social hierarchy.'
  },
  {
    id: '8',
    title: 'The Lord of the Rings',
    author: 'J.R.R. Tolkien',
    isbn: '9780618640157',
    genre: 'Fantasy',
    publicationDate: '1954-07-29',
    coverUrl: 'https://images.pexels.com/photos/3617500/pexels-photo-3617500.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'An epic high-fantasy novel about the quest to destroy the One Ring, a powerful artifact created by the Dark Lord Sauron.'
  }
];

export const genres = [...new Set(books.map(book => book.genre))];