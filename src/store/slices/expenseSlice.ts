import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where, 
  getDocs,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../../firebase/config';
import type { Transaction, TransactionState } from '../../types';
import { COLLECTIONS } from '../../utils/constants';

const initialState: TransactionState = {
  items: [],
  loading: false,
  error: null,
  isLoaded: false,
};

// Async thunks
export const fetchExpenses = createAsyncThunk(
  'expenses/fetchAll',
  async (userId: string, { rejectWithValue }) => {
    try {
      const q = query(
        collection(db, COLLECTIONS.EXPENSES),
        where('userId', '==', userId),
        orderBy('date', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const expenses: Transaction[] = [];
      querySnapshot.forEach((doc) => {
        expenses.push({ id: doc.id, ...doc.data() } as Transaction);
      });
      return expenses;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const addExpense = createAsyncThunk(
  'expenses/add',
  async (expense: Omit<Transaction, 'id'>, { rejectWithValue }) => {
    try {
      const docRef = await addDoc(collection(db, COLLECTIONS.EXPENSES), {
        ...expense,
        createdAt: Timestamp.now(),
      });
      return { id: docRef.id, ...expense };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateExpense = createAsyncThunk(
  'expenses/update',
  async ({ id, data }: { id: string; data: Partial<Transaction> }, { rejectWithValue }) => {
    try {
      const docRef = doc(db, COLLECTIONS.EXPENSES, id);
      await updateDoc(docRef, data);
      return { id, ...data };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteExpense = createAsyncThunk(
  'expenses/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteDoc(doc(db, COLLECTIONS.EXPENSES, id));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const expenseSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {
    clearExpenses: (state) => {
      state.items = [];
      state.isLoaded = false;
    },
  },
  extraReducers: (builder) => {
    // Fetch
    builder.addCase(fetchExpenses.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchExpenses.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload;
      state.isLoaded = true;
    });
    builder.addCase(fetchExpenses.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Add
    builder.addCase(addExpense.fulfilled, (state, action) => {
      state.items.unshift(action.payload as Transaction);
    });

    // Update
    builder.addCase(updateExpense.fulfilled, (state, action) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
    });

    // Delete
    builder.addCase(deleteExpense.fulfilled, (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    });
  },
});

export const { clearExpenses } = expenseSlice.actions;
export default expenseSlice.reducer;
