import { TouchableOpacity, View, Alert, StyleSheet, Text } from 'react-native';
import { theme } from '../theme';
// import AntDesign from '@expo/vector-icons/build/AntDesign';
import Feather from '@expo/vector-icons/Feather';


type Props = {
  name: string;
  isCompleted?: boolean;
};

export function ShoppingListItem({ name, isCompleted }: Props) {
  const handleDelete = () => {
    Alert.alert(
      `Are you sure you want to delete ${name}?`,
      'It will be gone for good',
      [
        {
          text: 'Delete',
          onPress: () => console.log('Ok, deleting.'),
          style: 'destructive',
        },
        { text: 'Cancel', style: 'cancel' },
      ],
      {
        cancelable: true,
      },
    );
  };

  return (
    <View
      style={[
        styles.itemContainer,
        isCompleted ? styles.completedItemContainer : undefined,
      ]}
    >
      <Text
        style={[
          styles.itemText,
          isCompleted ? styles.completedText : undefined,
        ]}
      >
        {name}
      </Text>
      <TouchableOpacity hitSlop={20} onPress={handleDelete}>
        {/* <AntDesign
          name="close-circle"
          size={24}
          color={isCompleted ? theme.colorLightGray : theme.colorRed}
        /> */}
        <Feather name="delete" size={24} color={isCompleted ? theme.colorLightGray : theme.colorRed} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderBottomColor: theme.colorCercular,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 18,
    fontWeight: '200',
  },
  //  deleteButton: {
  //    backgroundColor: theme.colorCercular,
  //    paddingHorizontal: 12,
  //    paddingVertical: 8,
  //    borderRadius: 4,
  //  },
  //  deleteButtonText: {
  //  color: theme.colorWhite,
  //   fontSize: 16,
  //    fontWeight: 'bold',
  //    textTransform: 'uppercase',
  //    letterSpacing: 1,
  //  },
  completedItemContainer: {
    backgroundColor: theme.colorGray,
    borderBottomColor: theme.colorLightGray,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: theme.colorLightGray,
    textDecorationColor: theme.colorLightGray,
  },
  //  completedDeleteButton: {
  //    backgroundColor: theme.colorLightGray,
  //  },
});
