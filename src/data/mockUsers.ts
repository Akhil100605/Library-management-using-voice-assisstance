import { User } from '../types';

export const users: User[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    preferences: {
      favoriteGenres: ['Science Fiction', 'Fantasy'],
      readingLevel: 'Advanced'
    },
    history: [
      {
        bookId: '4',
        timestamp: Date.now() - 7 * 24 * 60 * 60 * 1000,
        action: 'borrow'
      },
      {
        bookId: '3',
        timestamp: Date.now() - 30 * 24 * 60 * 60 * 1000,
        action: 'return'
      }
    ]
  },
  {
    id: '2',
    name: 'Bob Smith',
    preferences: {
      favoriteGenres: ['Classic', 'Romance'],
      readingLevel: 'Intermediate'
    },
    history: [
      {
        bookId: '1',
        timestamp: Date.now() - 14 * 24 * 60 * 60 * 1000,
        action: 'borrow'
      },
      {
        bookId: '5',
        timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
        action: 'view'
      }
    ]
  }
];

export const currentUser = users[0];