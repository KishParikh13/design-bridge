import { create } from 'zustand';

interface DesignState {
  components: any[];
  addComponent: (component: any) => void;
  removeComponent: (componentId: string) => void;
  updateComponent: (componentId: string, updates: Partial<any>) => void;
}

export const useDesignStore = create<DesignState>((set) => ({
  components: [],
  addComponent: (component) => set((state) => ({ 
    components: [...state.components, component] 
  })),
  removeComponent: (componentId) => set((state) => ({
    components: state.components.filter(c => c.id !== componentId)
  })),
  updateComponent: (componentId, updates) => set((state) => ({
    components: state.components.map(c => 
      c.id === componentId ? { ...c, ...updates } : c
    )
  }))
}));