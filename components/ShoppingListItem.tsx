import {
  TouchableOpacity,
  View,
  Alert,
  StyleSheet,
  Text,
  Pressable,
} from 'react-native';
import { theme } from '../theme';
// import AntDesign from '@expo/vector-icons/build/AntDesign';
import Feather from '@expo/vector-icons/Feather';
import Entypo from '@expo/vector-icons/Entypo';
import * as Haptics from 'expo-haptics';

type Props = {
  name: string;
  isCompleted?: boolean;
  onDelete: () => void;
  onToggleComplete: () => void;
};

export function ShoppingListItem({
  name,
  isCompleted,
  onDelete,
  onToggleComplete,
}: Props) {
  const handleDelete = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      `Are you sure you want to delete ${name}?`,
      'It will be gone for good',
      [
        {
          text: 'Delete',
          onPress: () => onDelete(),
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
    <Pressable
      onPress={onToggleComplete}
      style={[
        styles.itemContainer,
        isCompleted ? styles.completedItemContainer : undefined,
      ]}
    >
      <View style={styles.itemTextContainer}>
        <Entypo
          name={isCompleted ? 'check' : 'circle'}
          size={20}
          color={isCompleted ? theme.colorGray : theme.colorPink}
        />
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={[
            styles.itemText,
            isCompleted ? styles.completedText : undefined,
          ]}
        >
          {name}
        </Text>
      </View>

      <TouchableOpacity hitSlop={20} onPress={handleDelete}>
        {/* <AntDesign
          name="close-circle"
          size={24}
          color={isCompleted ? theme.colorLightGray : theme.colorRed}
        /> */}
        <Feather
          name="delete"
          size={24}
          color={isCompleted ? theme.colorGray : theme.colorPink}
        />
      </TouchableOpacity>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderBottomColor: theme.colorPink,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 18,
    fontWeight: '200',
    flex: 1,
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
    backgroundColor: theme.colorLightGray,
    borderBottomColor: theme.colorGray,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: theme.colorGray,
    textDecorationColor: theme.colorGray,
  },
  //  completedDeleteButton: {
  //    backgroundColor: theme.colorLightGray,
  //  },
  itemTextContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
});
