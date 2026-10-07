import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';

const ITEMS_URL =
  'https://raw.githubusercontent.com/nhyiramante1/web-and-mobile-exercises/main/data/items.json';

type Item = {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
};

//Added this to practice what I learned about making sure objects look as intended 
  //function to check for each item
  function isItem(value: unknown): value is Item {
    if (typeof value !==  'object' || value === null){
      return false;
    }
    return (
      typeof Reflect.get(value, "id") === "string" &&
      typeof Reflect.get(value, "title") === "string" &&
      typeof Reflect.get(value, "description") === "string" &&
      typeof Reflect.get(value, "category") === "string" &&
      typeof Reflect.get(value, "price") === "number"

    );
  }
  function isItemArray(value: unknown): value is Item[] {
    return (
      Array.isArray(value) && value.every(isItem)
    );
  }

export default function Index() {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState<Item[]>([]);

  const getItems = async () => {
    try {
      const response = await fetch(ITEMS_URL);
      const json: unknown= await response.json();
      if(!isItemArray(json)) {
        throw new Error ('Server returned invalid item data');
      }
      setData(json);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getItems();
  }, []);

  return (
    <View style={{ flex: 1, padding: 24 }}>
      {isLoading ? (
        <ActivityIndicator />
      ) : (
        <FlatList
          data={data}
          keyExtractor={({ id }) => id}
          renderItem={({ item }) => (
            <Text>
              {item.title}, {item.category}, {item.price}
            </Text>
          )}
        />
      )}
    </View>
  );
}