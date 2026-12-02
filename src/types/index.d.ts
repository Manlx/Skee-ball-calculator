type MainStore = typeof import('../store/store.ts').store
type RootState = ReturnType<typeof import('../store/store.ts').store.getState>;
type AppDispatch = typeof import('../store/store.ts').store.dispatch;