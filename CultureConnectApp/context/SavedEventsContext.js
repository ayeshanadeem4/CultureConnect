import { createContext, useState } from "react";

export const SavedEventsContext = createContext();

export function SavedEventsProvider({ children }) {
  const [savedEvents, setSavedEvents] = useState([]);

  const toggleSaveEvent = (event) => {
    const alreadySaved = savedEvents.some((item) => item.id === event.id);

    if (alreadySaved) {
      setSavedEvents(savedEvents.filter((item) => item.id !== event.id));
    } else {
      setSavedEvents([...savedEvents, event]);
    }
  };

  return (
    <SavedEventsContext.Provider value={{ savedEvents, toggleSaveEvent }}>
      {children}
    </SavedEventsContext.Provider>
  );
}