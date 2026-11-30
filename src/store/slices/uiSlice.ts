import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UiState {
  selectedFacilityId: string;
  globalSearch: string;
  isAddFacilityModalOpen: boolean;
  isCreateTicketModalOpen: boolean;
  isCreateTaskModalOpen: boolean;
  isNotificationsOpen: boolean;
}

const initialState: UiState = {
  selectedFacilityId: 'all',
  globalSearch: '',
  isAddFacilityModalOpen: false,
  isCreateTicketModalOpen: false,
  isCreateTaskModalOpen: false,
  isNotificationsOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSelectedFacilityId: (state, action: PayloadAction<string>) => {
      state.selectedFacilityId = action.payload;
    },
    setGlobalSearch: (state, action: PayloadAction<string>) => {
      state.globalSearch = action.payload;
    },
    setModalOpen: (
      state,
      action: PayloadAction<{
        modal: keyof Omit<UiState, 'selectedFacilityId' | 'globalSearch'>;
        open: boolean;
      }>
    ) => {
      state[action.payload.modal] = action.payload.open;
    },
  },
});

export const { setSelectedFacilityId, setGlobalSearch, setModalOpen } = uiSlice.actions;
export default uiSlice.reducer;
