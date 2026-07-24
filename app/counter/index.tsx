import { Text, View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { theme } from '../../theme';
import { registerForPushNotificationsAsync } from '../../utils/registerForPushNotificationsAsync';
import * as Notifications from 'expo-notifications';
import { useState, useEffect } from 'react';
import { TimeSegment } from '../../components/TimeSegment';
import { intervalToDuration, isBefore } from 'date-fns';

const timeStamp = Date.now() + 10 * 1000;

type CountdownStatus = {
  isOverDue: boolean;
  disstance: ReturnType<typeof intervalToDuration> | null;
};

export default function CounterScreen() {
  const [secondElapsed, setSecondElapsed] = useState(0);

  const [status, setStatus] = useState<CountdownStatus>({
    isOverDue: false,
    disstance: {},
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const isOverDue = isBefore(timeStamp, Date.now());

      const disstance = intervalToDuration(
        isOverDue
          ? { end: Date.now(), start: timeStamp }
          : { start: Date.now(), end: timeStamp },
      );
      setStatus({
        isOverDue,
        disstance,
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const scheduleNotification = async () => {
    const result = await registerForPushNotificationsAsync();
    if (result === 'granted') {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "I'm a notification from your app! 📨",
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 3,
        },
      });
    } else {
      Alert.alert(
        'Unable to schedule notification',
        'Enable the notifications permission for Expo Go in settings',
      );
    }
  };

  return (
    <View
      style={[
        styles.container,
        status.isOverDue ? styles.containerLate : undefined,
      ]}
    >
      {!status.isOverDue ? (
        <Text style={[styles.heading]}>Thing due in</Text>
      ) : (
        <Text style={[styles.heading, styles.whiteText]}>Thing overdue by</Text>
      )}
      <View style={styles.row}>
        <TimeSegment
          unit="Days"
          number={status.disstance?.days ?? 0}
          textStyle={status.isOverDue ? styles.whiteText : undefined}
        />
        <TimeSegment
          unit="Hours"
          number={status.disstance?.hours ?? 0}
          textStyle={status.isOverDue ? styles.whiteText : undefined}
        />
        <TimeSegment
          unit="Minutes"
          number={status.disstance?.minutes ?? 0}
          textStyle={status.isOverDue ? styles.whiteText : undefined}
        />
        <TimeSegment
          unit="Seconds"
          number={status.disstance?.seconds ?? 0}
          textStyle={status.isOverDue ? styles.whiteText : undefined}
        />
      </View>
      <TouchableOpacity
        onPress={scheduleNotification}
        style={styles.button}
        activeOpacity={0.7}
      >
       <Text style={styles.buttonText}>I've done the thing!</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colorWhite,
  },
  button: {
    backgroundColor: theme.colorCercular,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  text: {
    color: theme.colorWhite,
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
    row: {
    flexDirection: "row",
    marginBottom: 24,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 24,
    color: theme.colorBlack,
  },
  containerLate: {
    backgroundColor: theme.colorRed,
  },
  whiteText: {
    color: theme.colorWhite,
  },
  buttonText: {
    color: theme.colorWhite,
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
