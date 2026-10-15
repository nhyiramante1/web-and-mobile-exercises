/**
 * Item Type Definition
 *
 * This module defines the primary item data type, a default value for error
 * handling, and the type guards that check data from the server.
 */

export interface Item {
    id: string;
    title: string;
    description: string;
    category: string;
    price: number;
}

export const defaultItem: Item = {
    id: '',
    title: 'Item not found',
    description: 'This item could not be found.',
    category: 'Unknown',
    price: 0
};

/**
 * Checks that an unknown value really is an Item. We cannot trust JSON from
 * the network, so each field is checked instead of using a type assertion.
 */
export function isItem(value: unknown): value is Item {
    if (typeof value !== 'object' || value === null) {
        return false;
    }
    return (
        typeof Reflect.get(value, 'id') === 'string' &&
        typeof Reflect.get(value, 'title') === 'string' &&
        typeof Reflect.get(value, 'description') === 'string' &&
        typeof Reflect.get(value, 'category') === 'string' &&
        typeof Reflect.get(value, 'price') === 'number'
    );
}

/** Checks that an unknown value is an array in which every entry is an Item. */
export function isItemArray(value: unknown): value is Item[] {
    return Array.isArray(value) && value.every(isItem);
}
