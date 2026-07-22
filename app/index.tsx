import { StyleSheet,  View, TextInput, ScrollView } from 'react-native';
import {ShoppingListItem} from '../components/ShoppingListItem';
import { useState } from 'react';
import { theme } from '../theme';

type ShoppingListItemType = {
  id: string | number;
  name: string;
}

const initalList: ShoppingListItemType[] = [
  { id: 1, name: 'Milk' },
  { id: 2, name: 'Eggs' },
  { id: 3, name: 'Bread' },
];

export default function App() {
  const [shoppingList, setShoppingList] = useState<ShoppingListItemType[]>(initalList);
  const [value, setValue] = useState<string>('');

  const handleSubmit = () => {
    if(value){
      const newShoppingListItem = [{
        id: new Date().toTimeString(), 
        name: value,
      }, ...shoppingList];
      setShoppingList(newShoppingListItem);
      setValue('');
    } 
  };

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.contentContainer}
      stickyHeaderIndices={[0]}
    >
      <TextInput
        value={value}
        style={styles.TextInput}
        onChangeText={setValue}
        placeholder="Add an item"
        onSubmitEditing={handleSubmit}
        returnKeyType="done"
      />

      {shoppingList.map((item) => (
        <ShoppingListItem key={item.id} name={item.name} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
  },
  TextInput: {
    backgroundColor: theme.colorWhite,
    borderRadius: 45,
    borderColor: theme.colorLightGray,
    borderWidth: 2,
    padding: 12,
    fontSize: 16,
    marginHorizontal: 12,
    marginBottom: 12,
    paddingHorizontal: 10,
  },
  contentContainer: {
    paddingTop: 24,
    paddingBottom: 24,
  },
});
