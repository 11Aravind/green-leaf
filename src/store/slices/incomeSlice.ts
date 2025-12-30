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
};

// Async thunks
export const fetchIncome = createAsyncThunk(
  'income/fetchAll',
  async (userId: string, { rejectWithValue }) => {
    try {
      const q = query(
        collection(db, COLLECTIONS.INCOME),
        where('userId', '==', userId),
        orderBy('date', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const income: Transaction[] = [];
      querySnapshot.forEach((doc) => {
        income.push({ id: doc.id, ...doc.data() } as Transaction);
      });
      return income;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const addIncome = createAsyncThunk(
  'income/add',
  async (income: Omit<Transaction, 'id'>, { rejectWithValue }) => {
    try {
      const docRef = await addDoc(collection(db, COLLECTIONS.INCOME), {
        ...income,
        createdAt: Timestamp.now(),
      });
      return { id: docRef.id, ...income };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateIncome = createAsyncThunk(
  'income/update',
  async ({ id, data }: { id: string; data: Partial<Transaction> }, { rejectWithValue }) => {
    try {
      const docRef = doc(db, COLLECTIONS.INCOME, id);
      await updateDoc(docRef, data);
      return { id, ...data };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteIncome = createAsyncThunk(
  'income/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteDoc(doc(db, COLLECTIONS.INCOME, id));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const incomeSlice = createSlice({
  name: 'income',
  initialState,
  reducers: {
    clearIncome: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    // Fetch
    builder.addCase(fetchIncome.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchIncome.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload;
    });
    builder.addCase(fetchIncome.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Add
    builder.addCase(addIncome.fulfilled, (state, action) => {
      state.items.unshift(action.payload as Transaction);
    });

    // Update
    builder.addCase(updateIncome.fulfilled, (state, action) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
    });

    // Delete
    builder.addCase(deleteIncome.fulfilled, (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    });
  },
});

export const { clearIncome } = incomeSlice.actions;
export default incomeSlice.reducer;
