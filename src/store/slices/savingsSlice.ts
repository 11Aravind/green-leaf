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
export const fetchSavings = createAsyncThunk(
  'savings/fetchAll',
  async (userId: string, { rejectWithValue }) => {
    try {
      const q = query(
        collection(db, COLLECTIONS.SAVINGS),
        where('userId', '==', userId),
        orderBy('date', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const savings: Transaction[] = [];
      querySnapshot.forEach((doc) => {
        savings.push({ id: doc.id, ...doc.data() } as Transaction);
      });
      return savings;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const addSavings = createAsyncThunk(
  'savings/add',
  async (savings: Omit<Transaction, 'id'>, { rejectWithValue }) => {
    try {
      const docRef = await addDoc(collection(db, COLLECTIONS.SAVINGS), {
        ...savings,
        createdAt: Timestamp.now(),
      });
      return { id: docRef.id, ...savings };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateSavings = createAsyncThunk(
  'savings/update',
  async ({ id, data }: { id: string; data: Partial<Transaction> }, { rejectWithValue }) => {
    try {
      const docRef = doc(db, COLLECTIONS.SAVINGS, id);
      await updateDoc(docRef, data);
      return { id, ...data };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteSavings = createAsyncThunk(
  'savings/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteDoc(doc(db, COLLECTIONS.SAVINGS, id));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const savingsSlice = createSlice({
  name: 'savings',
  initialState,
  reducers: {
    clearSavings: (state) => {
      state.items = [];
      state.isLoaded = false;
    },
  },
  extraReducers: (builder) => {
    // Fetch
    builder.addCase(fetchSavings.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchSavings.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload;
      state.isLoaded = true;
    });
    builder.addCase(fetchSavings.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Add
    builder.addCase(addSavings.fulfilled, (state, action) => {
      state.items.unshift(action.payload as Transaction);
    });

    // Update
    builder.addCase(updateSavings.fulfilled, (state, action) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
    });

    // Delete
    builder.addCase(deleteSavings.fulfilled, (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    });
  },
});

export const { clearSavings } = savingsSlice.actions;
export default savingsSlice.reducer;
