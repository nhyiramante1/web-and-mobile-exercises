/**
 * ItemContext - React Context for managing application items
 *
 * This context provides centralized state management for the item list.
 * Items are fetched from a static JSON file on the Calvin CS site when the
 * app starts, and then managed in component state, including the ability to
 * delete them. Every screen reads the same items from here.
 *
 * @example
 * ```tsx
 * // Wrap your app with the provider
 * <ItemProvider>
 *   ... app components ...
 * </ItemProvider>
 *
 * // Use in components
 * const { items, isLoading, error, deleteItem, reload } = useItemContext();
 * ```
 */

import React, {
    createContext,
    useState,
    ReactNode,
    useContext,
    useEffect,
    useCallback,
} from "react";
import { Item, isItemArray } from "../types/Item";

const ITEMS_URL =
    "https://raw.githubusercontent.com/nhyiramante1/web-and-mobile-exercises/main/data/items.json";

/**
 * This context type defines the shape of the context value: the items, whether
 * they are still loading, any loading error, and functions to delete an item
 * by its unique identifier and to try loading again.
 *
 * @interface ItemContextType
 * @property items - Array of all available items
 * @property isLoading - True while the items are being fetched
 * @property error - A message when the fetch failed, otherwise null
 * @property deleteItem - Function to remove an item by its ID
 * @property reload - Function to fetch the items again after a failure
 */
interface ItemContextType {
    items: Item[];
    isLoading: boolean;
    error: string | null;
    deleteItem: (id: string) => void;
    reload: () => void;
}

/**
 * This creates and exports the context for item state management.
 * It returns undefined if used outside of ItemProvider, which allows
 * components to detect if they're properly wrapped.
 */
export const ItemContext = createContext<ItemContextType | undefined>(undefined);

/**
 * This creates and exports the provider component.
 *
 * It fetches the items from the JSON file and provides methods to manipulate
 * them, using React state to manage them.
 *
 * @param children - React components that need access to item context
 */
export const ItemProvider: React.FC<{ children: ReactNode }> = ({
    children,
}) => {
    const [items, setItems] = useState<Item[]>([]);
    // Starts true because the first fetch begins as soon as the app does
    const [isLoading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Changing this number makes the effect below run again, which is how
    // reload() repeats the fetch
    const [attempt, setAttempt] = useState(0);

    // Fetch after the first render, and again whenever attempt changes
    useEffect(() => {
        // Set by the cleanup function so a fetch that finishes after the
        // effect has been replaced does not overwrite newer state
        let cancelled = false;

        /**
         * Fetches the items and stores them. fetch only rejects when the
         * network fails, not on an HTTP error status, so the status is
         * checked as well. The parsed body is typed unknown and checked
         * before it is used.
         */
        const loadItems = async () => {
            try {
                const response = await fetch(ITEMS_URL);
                if (!response.ok) {
                    throw new Error(`The server answered ${response.status}`);
                }
                const json: unknown = await response.json();
                if (!isItemArray(json)) {
                    throw new Error("Server returned invalid item data");
                }
                if (!cancelled) setItems(json);
            } catch (e) {
                if (!cancelled) {
                    setError(e instanceof Error ? e.message : "Could not load the items");
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        loadItems();
        return () => {
            cancelled = true;
        };
    }, [attempt]);

    /**
     * Shows the loading state again and repeats the fetch. The state is reset
     * here, not in the effect, because it is only needed on a retry.
     */
    const reload = useCallback(() => {
        setLoading(true);
        setError(null);
        setAttempt((n) => n + 1);
    }, []);

    /**
     * Removes an item from the list by filtering out the matching ID
     *
     * Uses React.useCallback to memoize the function, which prevents
     * unnecessary re-renders of child components that receive this
     * function as a prop.
     *
     * @param id - The unique identifier of the item to delete
     */
    const deleteItem = useCallback((id: string) => {
        setItems((prevItems) => prevItems.filter((item) => item.id !== id));
    }, []); // Empty dependency array - function doesn't depend on any props or state

    // Context value object containing all state and actions
    const value: ItemContextType = {
        items,
        isLoading,
        error,
        deleteItem,
        reload,
    };

    return <ItemContext.Provider value={value}>{children}</ItemContext.Provider>;
};

/**
 * Custom hook to safely access ItemContext
 *
 * It handles the null check and provides a helpful error message if used
 * outside of ItemProvider. This eliminates boilerplate in components.
 *
 * @returns The context value containing the items, loading state and actions
 * @throws Error if used outside of ItemProvider
 */
export const useItemContext = () => {
    const context = useContext(ItemContext);
    if (!context) {
        throw new Error("useItemContext must be used within an ItemProvider");
    }
    return context;
};
