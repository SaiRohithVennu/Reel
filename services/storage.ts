import { get, set } from 'idb-keyval';
import { AIContentType, CharacterPortrait, Book } from '../types';

const getKey = (bookId: string, pageIndex: number, type: AIContentType) => 
  `reelbook_${bookId}_${pageIndex}_${type}`;

const CUSTOM_LIBRARY_KEY = 'reelbook_custom_library';

// --- Media Storage ---

export const saveMedia = async (
  bookId: string, 
  pageIndex: number, 
  type: AIContentType, 
  content: string | CharacterPortrait[]
) => {
  const key = getKey(bookId, pageIndex, type);
  await set(key, content);
};

export const getMedia = async (
  bookId: string, 
  pageIndex: number, 
  type: AIContentType
): Promise<string | CharacterPortrait[] | undefined> => {
  const key = getKey(bookId, pageIndex, type);
  return await get(key);
};

export const checkAvailableMedia = async (
  bookId: string, 
  pageIndex: number
): Promise<Set<AIContentType>> => {
  const types = [
    AIContentType.IMAGE, 
    AIContentType.VIDEO, 
    AIContentType.SUMMARY, 
    AIContentType.PORTRAITS
  ];
  
  const available = new Set<AIContentType>();
  
  await Promise.all(types.map(async (type) => {
    const key = getKey(bookId, pageIndex, type);
    const val = await get(key);
    if (val) available.add(type);
  }));
  
  return available;
};

// --- Custom Books Storage ---

export const saveCustomBooks = async (books: Book[]) => {
  // Only save the necessary data to recreate the book list
  // Note: Storing large PDFs text in IndexedDB is generally okay, but be mindful of quotas.
  await set(CUSTOM_LIBRARY_KEY, books);
};

export const getCustomBooks = async (): Promise<Book[]> => {
  const books = await get(CUSTOM_LIBRARY_KEY);
  return books || [];
};
